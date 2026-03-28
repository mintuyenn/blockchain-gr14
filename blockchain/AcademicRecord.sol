// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract AcademicRecord {

    address public owner;

    struct Record {
        string studentId;
        bytes32 fileHash;
        string fileUrl;
        string degreeType;
        string classification;
        uint256 gpa; // lưu dạng *100 (VD: 3.75 => 375)
        string conduct;
        uint256 issueDate;
        uint256 graduationDate;
        uint256 timestamp;
        bool isValid;
        bool isRevoked;
    }

    mapping(bytes32 => Record) private records;
    mapping(string => bytes32[]) private studentRecords;
    bytes32[] private recordHashes;

    // Mapping mới: MSSV => Mã Hash của bằng đang có hiệu lực (active)
    // Nếu bytes32(0) nghĩa là sinh viên này chưa có bằng hoặc bằng đã bị thu hồi
    mapping(string => bytes32) private activeStudentHash;

    mapping(address => bool) public admins;

    event RecordCreated(string studentId, bytes32 fileHash, uint256 timestamp);
    event RecordRevoked(bytes32 fileHash, uint256 timestamp);
    event AdminAdded(address admin);
    event AdminRemoved(address admin);

    modifier onlyOwner() {
        require(msg.sender == owner, "Not owner");
        _;
    }

    modifier onlyAdmin() {
        require(admins[msg.sender], "Not admin");
        _;
    }

    constructor() {
        owner = msg.sender;
        admins[msg.sender] = true;
    }

    // ================= ADMIN =================

    function addAdmin(address _admin) public onlyOwner {
        require(_admin != address(0), "Invalid address");
        admins[_admin] = true;
        emit AdminAdded(_admin);
    }

    function removeAdmin(address _admin) public onlyOwner {
        admins[_admin] = false;
        emit AdminRemoved(_admin);
    }

    // ================= CREATE =================

    function createRecord(
        string memory _studentId,
        bytes32 _fileHash,
        string memory _fileUrl,
        string memory _degreeType,
        string memory _classification,
        uint256 _gpa,
        string memory _conduct,
        uint256 _issueDate,
        uint256 _graduationDate
    ) public onlyAdmin {
        // 1. Kiểm tra fileHash: Chỉ cho phép cấp nếu file chưa tồn tại HOẶC đã bị thu hồi
        require(
            records[_fileHash].timestamp == 0 || records[_fileHash].isRevoked, 
            "File hash exists and is still valid"
        );

        // 2. Kiểm tra MSSV: Mỗi sinh viên chỉ được phép có 1 bằng ACTIVE duy nhất
        require(
            activeStudentHash[_studentId] == bytes32(0), 
            "Student already has an active record. Revoke it first."
        );

        Record memory newRecord = Record({
            studentId: _studentId,
            fileHash: _fileHash,
            fileUrl: _fileUrl,
            degreeType: _degreeType,
            classification: _classification,
            gpa: _gpa,
            conduct: _conduct,
            issueDate: _issueDate,
            graduationDate: _graduationDate,
            timestamp: block.timestamp,
            isValid: true,
            isRevoked: false
        });

        records[_fileHash] = newRecord;
        
        // Cập nhật trạng thái active cho sinh viên
        activeStudentHash[_studentId] = _fileHash;

        // Chỉ thêm vào danh sách quản lý chung nếu là hash hoàn toàn mới trong lịch sử
        if (records[_fileHash].timestamp == 0) {
            recordHashes.push(_fileHash);
            studentRecords[_studentId].push(_fileHash);
        }

        emit RecordCreated(_studentId, _fileHash, block.timestamp);
    }

    // ================= REVOKE =================

    function revokeRecord(bytes32 _fileHash) public onlyAdmin {
        require(records[_fileHash].timestamp != 0, "Record not found");
        require(!records[_fileHash].isRevoked, "Already revoked");

        string memory studentId = records[_fileHash].studentId;

        records[_fileHash].isValid = false;
        records[_fileHash].isRevoked = true;

        // Xóa trạng thái active của sinh viên để họ có thể nhận bằng mới
        if (activeStudentHash[studentId] == _fileHash) {
            delete activeStudentHash[studentId];
        }

        emit RecordRevoked(_fileHash, block.timestamp);
    }

    // ================= GET =================

    function getRecordByHash(bytes32 _fileHash) public view returns (Record memory) {
        require(records[_fileHash].timestamp != 0, "Not found");
        return records[_fileHash];
    }

    function getRecordByStudentId(string memory _studentId) public view returns (Record[] memory) {
        bytes32[] memory hashes = studentRecords[_studentId];
        Record[] memory result = new Record[](hashes.length);
        for (uint i = 0; i < hashes.length; i++) {
            result[i] = records[hashes[i]];
        }
        return result;
    }

    function getRecordCount() public view returns (uint256) {
        return recordHashes.length;
    }

    function getAllRecords() public view returns (Record[] memory) {
        uint256 total = recordHashes.length;
        Record[] memory result = new Record[](total);
        for (uint i = 0; i < total; i++) {
            result[i] = records[recordHashes[i]];
        }
        return result;
    }

    // Kiểm tra xem sinh viên có bằng nào đang hiệu lực không
    function getActiveRecordHash(string memory _studentId) public view returns (bytes32) {
        return activeStudentHash[_studentId];
    }
    
}