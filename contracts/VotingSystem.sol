// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

contract VotingSystem {
    struct Poll {
        uint256 id;
        string title;
        string[] candidates;
        uint256[] votes;
        uint256 endTime;
        address creator;
        bool active;
        mapping(address => bool) hasVoted;
    }
    
    mapping(uint256 => Poll) public polls;
    uint256 public pollCount;
    
    event PollCreated(uint256 indexed pollId, string title, address indexed creator);
    event VoteCast(uint256 indexed pollId, uint256 candidateIndex, address indexed voter);
    
    function createPoll(
        string memory _title,
        string[] memory _candidates,
        uint256 _durationMinutes
    ) public returns (uint256) {
        require(_candidates.length >= 2, "At least 2 candidates required");
        require(_durationMinutes > 0, "Duration must be positive");
        
        uint256 pollId = pollCount++;
        Poll storage newPoll = polls[pollId];
        
        newPoll.id = pollId;
        newPoll.title = _title;
        newPoll.candidates = _candidates;
        newPoll.votes = new uint256[](_candidates.length);
        newPoll.endTime = block.timestamp + (_durationMinutes * 60);
        newPoll.creator = msg.sender;
        newPoll.active = true;
        
        emit PollCreated(pollId, _title, msg.sender);
        return pollId;
    }
    
    function vote(uint256 _pollId, uint256 _candidateIndex) public {
        Poll storage poll = polls[_pollId];
        
        require(poll.active, "Poll does not exist or is inactive");
        require(block.timestamp < poll.endTime, "Poll has ended");
        require(!poll.hasVoted[msg.sender], "You have already voted");
        require(_candidateIndex < poll.candidates.length, "Invalid candidate");
        
        poll.hasVoted[msg.sender] = true;
        poll.votes[_candidateIndex]++;
        
        emit VoteCast(_pollId, _candidateIndex, msg.sender);
    }
    
    function getPoll(uint256 _pollId) public view returns (
        uint256 id,
        string memory title,
        string[] memory candidates,
        uint256[] memory votes,
        uint256 endTime,
        address creator,
        bool active
    ) {
        Poll storage poll = polls[_pollId];
        return (
            poll.id,
            poll.title,
            poll.candidates,
            poll.votes,
            poll.endTime,
            poll.creator,
            poll.active
        );
    }
    
    function hasUserVoted(uint256 _pollId, address _user) public view returns (bool) {
        return polls[_pollId].hasVoted[_user];
    }
    
    function getAllPolls() public view returns (uint256[] memory) {
        uint256[] memory activePollIds = new uint256[](pollCount);
        uint256 activeCount = 0;
        
        for (uint256 i = 0; i < pollCount; i++) {
            if (polls[i].active) {
                activePollIds[activeCount] = i;
                activeCount++;
            }
        }
        
        // Resize array to actual count
        uint256[] memory result = new uint256[](activeCount);
        for (uint256 i = 0; i < activeCount; i++) {
            result[i] = activePollIds[i];
        }
        
        return result;
    }
}
