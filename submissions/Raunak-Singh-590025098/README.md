# PeerStudy
A decentralised study board for notes, doubts and messages. PeerJS establishes WebRTC data channels; its public signalling service exchanges connection metadata. No application server or central message database is used. WebRTC may use configured ICE relays depending on network conditions.

## Run and test
Deploy on GitHub Pages (HTTPS). Open on two devices, enter names, copy device A's code into device B and click Connect. Publish a note on either device. Connect a third device to test history. Refresh a device, reconnect using its new code and check history and duplicates. Test on campus Wi-Fi and mobile data; connectivity is not guaranteed. Each browser retains its own board, so use a dedicated browser profile for a separate study group. Only share codes with trusted classmates.

## Problems addressed
1. Late joiners: send existing entries when a connection opens.
2. Refresh: persist entries in localStorage.
3. Ordering: Lamport-style logical counter and unique ID tie-breaker.
4. Duplicates: map keyed by unique message ID.
5. Malicious input: validate fields, cap text and board size, render via textContent. This is not full protection against hostile peers or transport-level flooding.
6. Guessable rooms: random PeerJS connection identifiers instead of named public rooms. This is not authentication.

## Libraries
PeerJS 1.5.5 (https://peerjs.com/), public PeerJS signalling service, WebRTC and browser localStorage.

## Submission details (complete before submitting)
Group name: TBD
Members, SAP IDs and actual contributions: TBD (four members, each must commit their own work).
Live link: TBD
Screenshots: add screenshots from actual two-device testing.

## Development issue log
The assignment requires five issues actually encountered, their causes, attempted fixes and final solutions. Record real observations during implementation and testing; do not present hypothetical issues as observed. Suggested test areas: refresh persistence, duplicate sync, simultaneous messages, HTML input, and network connectivity.

## GitHub submission
Fork https://github.com/Yogeshrathia07/P2P_App, add three collaborators, and place these files inside submissions/<group-name>/. Each member should implement or test and commit genuine contributions. Enable Pages from main / root. Open a pull request to the original repository main branch with group name, project name, members, SAP IDs and live link. The stated deadline is 24 November; confirm whether late submission is accepted.

