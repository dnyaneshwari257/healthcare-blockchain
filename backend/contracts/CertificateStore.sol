// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract CertificateStore {

    struct Certificate {
        string patientId;
        string hash;
    }

    Certificate[] public certificates;

    function storeCertificate(string memory patientId, string memory hash) public {
        certificates.push(Certificate(patientId, hash));
    }

    function verifyHash(string memory hash) public view returns (bool) {
        for (uint i = 0; i < certificates.length; i++) {
            if (
                keccak256(bytes(certificates[i].hash)) ==
                keccak256(bytes(hash))
            ) {
                return true;
            }
        }
        return false;
    }
}