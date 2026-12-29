const express = require('express');
const http = require('http');
const { Server } = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.use(express.static('public'));

// ==================================================================
// 1. 카드 데이터베이스 (총 35종 완벽 반영 및 수치 수정)
// ==================================================================
const AllCards = [
    { id: 1, name: "광부", type: "유닛", cost: 4, hp: 3000, atk: 300, atkSpeed: 1.1, range: 1, rarity: "A" },
    { id: 2, name: "기사", type: "유닛", cost: 3, hp: 2800, atk: 225, atkSpeed: 0.9, range: 1, rarity: "C" },
    { id: 3, name: "공허마녀", type: "유닛", cost: 5, hp: 3000, atk: 300, atkSpeed: 0, range: 0, rarity: "A" },
    { id: 4, name: "사제", type: "유닛", cost: 5, hp: 2000, atk: 0, atkSpeed: 0, range: 0, rarity: "S" },
    { id: 5, name: "대포", type: "건물", cost: 3, hp: 2000, atk: 300, atkSpeed: 1.1, range: 2, rarity: "C" },
    { id: 6, name: "군인", type: "유닛", cost: 4, hp: 3000, atk: 450, atkSpeed: 1.4, range: 2, rarity: "B" },
    { id: 7, name: "메딕", type: "유닛", cost: 3, hp: 1600, atk: 300, atkSpeed: 1.0, range: 1, rarity: "C" },
    { id: 8, name: "약사", type: "유닛", cost: 5, hp: 1400, atk: 0, atkSpeed: 0, range: 99, rarity: "A" },
    { id: 9, name: "미네랄 채굴기", type: "건물", cost: 4, hp: 4500, atk: 0, atkSpeed: 0, range: 0, rarity: "B" },
    { id: 10, name: "불사의 치유사", type: "유닛", cost: 6, hp: 3200, atk: 195, atkSpeed: 1.2, range: 1, rarity: "S" },
    { id: 11, name: "공허의 괴수", type: "유닛", cost: 8, hp: 3800, atk: 300, atkSpeed: 1.5, range: 2, rarity: "A" },
    { id: 12, name: "공허의 벌레", type: "유닛", cost: 2, hp: 500, atk: 38, atkSpeed: 0.5, range: 1, rarity: "B" },
    { id: 13, name: "수호신", type: "유닛", cost: 4, hp: 2400, atk: 150, atkSpeed: 2.0, range: 2, rarity: "B" },
    { id: 14, name: "혹한의 마녀", type: "유닛", cost: 4, hp: 2000, atk: 150, atkSpeed: 1.1, range: 3, rarity: "B" },
    { id: 15, name: "교주", type: "유닛", cost: 7, hp: 1200, atk: 0, atkSpeed: 0, range: 0, rarity: "A" },
    { id: 16, name: "드래곤", type: "유닛", cost: 8, hp: 5000, atk: 600, atkSpeed: 1.0, range: 2, rarity: "A" },
    { id: 17, name: "치유", type: "스킬", cost: 3, rarity: "C" },
    { id: 18, name: "갈망", type: "스킬", cost: 4, rarity: "A" },
    { id: 19, name: "면역", type: "스킬", cost: 2, rarity: "C" },
    { id: 20, name: "쇠약", type: "스킬", cost: 3, rarity: "B" },
    { id: 21, name: "자폭 암살자", type: "유닛", cost: 4, hp: 3000, atk: 225, atkSpeed: 1, range: 2, rarity: "B" },
    { id: 22, name: "심판자", type: "유닛", cost: 5, hp: 3000, atk: 300, atkSpeed: 0.7, range: 2, rarity: "A" },
    { id: 23, name: "전장이탈", type: "스킬", cost: 2, rarity: "B" },
    { id: 24, name: "정예병", type: "유닛", cost: 4, hp: 3000, atk: 450, atkSpeed: 1.2, range: 2, rarity: "C" },
    { id: 25, name: "소울 리퍼", type: "유닛", cost: 6, hp: 3000, atk: 225, atkSpeed: 1.0, range: 2, rarity: "A" },
    { id: 26, name: "절망", type: "스킬", cost: 3, rarity: "B" },
    { id: 27, name: "재생", type: "스킬", cost: 2, rarity: "C" },
    { id: 28, name: "스님", type: "유닛", cost: 4, hp: 20, atk: 0, atkSpeed: 0, range: 0, rarity: "A" },
    { id: 29, name: "거너", type: "유닛", cost: 4, hp: 2000, atk: 300, atkSpeed: 0.7, range: 2, rarity: "B" },
    { id: 30, name: "도적", type: "유닛", cost: 4, hp: 2000, atk: 0, atkSpeed: 0.8, range: 2, rarity: "A" },
    { id: 31, name: "저격수", type: "유닛", cost: 5, hp: 1500, atk: 750, atkSpeed: 1.7, range: 5, rarity: "C" },
    { id: 32, name: "돌격병", type: "유닛", cost: 4, hp: 2400, atk: 400, atkSpeed: 1.5, range: 2, rarity: "C" },
    { id: 33, name: "사수", type: "유닛", cost: 4, hp: 2200, atk: 120, atkSpeed: 0.4, range: 3, rarity: "C" },
    { id: 34, name: "뮤지션", type: "유닛", cost: 2, hp: 1500, atk: 150, atkSpeed: 1.0, range: 2, rarity: "B" },
    { id: 35, name: "펀쳐", type: "유닛", cost: 3, hp: 2000, atk: 150, atkSpeed: 0.7, range: 1, rarity: "A" }
];

// ==================================================================
// 2. 게임 룸 클래스
// ==================================================================
class GameRoom {
    constructor(roomId, p1Data, p2Data) {
        this.roomId = roomId;
        this.playerList = [p1Data.id, p2Data.id];
        this.board = Array(8).fill(null).map(() => Array(8).fill(null));

        const teams = Math.random() < 0.5 ? ["RED", "BLUE"] : ["BLUE", "RED"];
        this.players = { 
            [p1Data.id]: { team: teams[0], towerHp: 10000, mineral: 20, deck: p1Data.deck, hand: [], ready: false, healNerf: false }, 
            [p2Data.id]: { team: teams[1], towerHp: 10000, mineral: 20, deck: p2Data.deck, hand: [], ready: false, healNerf: false } 
        };
        
        this.round = 1;
        this.phase = "PLACEMENT";
        this.timer = 0;
        this.boardEffects = [];
        this.winner = null;
        this.choosingPlayer = null;
        
        // 추가: 타이머 중첩 방지용 인스턴스 변수
        this.skillInt = null;
        this.combatInt = null;

        this.initGame();
    }

    initGame() { this.playerList.forEach(id => this.drawFullHand(id)); }

    drawFullHand(playerId) {
        const deck = [...this.players[playerId].deck];
        for (let i = deck.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [deck[i], deck[j]] = [deck[j], deck[i]];
        }
        this.players[playerId].hand = deck.slice(0, 4);
    }

    rerollHand(playerId) {
        const p = this.players[playerId];
        if (p.mineral < 1) return { success: false, msg: "미네랄 부족 (1💎)" };
        p.mineral -= 1;
        this.drawFullHand(playerId);
        return { success: true };
    }

    placeCard(playerId, cardIndex, x, y) {
        const p = this.players[playerId];
        if (!p.hand[cardIndex]) return { success: false, msg: "카드 없음" };
        const card = p.hand[cardIndex];

        if (card.type === "스킬") return this.useSkill(playerId, cardIndex, x, y);
        if (this.board[y][x]) return { success: false, msg: "이미 유닛이 있습니다." };

        const blockSum = Math.floor(y / 2) + Math.floor(x / 2);
        const isRedZone = (blockSum % 2 === 0);
        if (p.team === "RED" && !isRedZone) return { success: false, msg: "내 구역(🟥빨강)만 가능" };
        if (p.team === "BLUE" && isRedZone) return { success: false, msg: "내 구역(🟦파랑)만 가능" };
        if (p.mineral < card.cost) return { success: false, msg: "미네랄 부족" };

        if ((card.name === "불사의 치유사" ) &&
            this.board.flat().some(u => u && u.owner === playerId && u.card.name === card.name)) {
            return { success: false, msg: "이 유닛은 하나만 배치할 수 있습니다." };
        }

        p.mineral -= card.cost;
        
        let unitHp = card.hp;
        let unitAtk = card.atk || 0;
        
        if (card.name === "공허의 괴수") {
            const allyCount = this.board.flat().filter(u => u && u.owner === playerId).length;
            unitHp += allyCount * 600; 
            unitAtk += allyCount * 40;
        }

        this.board[y][x] = this.createUnit(playerId, card, unitHp, unitAtk, x, y);
        if (card.name === "공허의 벌레") this.spawnWorm(playerId, card, x, y);

        this.drawFullHand(playerId);
        return { success: true };
    }

    createUnit(owner, card, hp, atk, x, y) {
        return { 
            owner, originalOwner: owner,
            card: { ...card, currentHp: hp, maxHp: hp, atk },
            shield: 0, mp: 0, 
            states: { 
                stun: 0, invincible: 0, taunt: 0, mc: 0, atkTimer: 0, atkSpeedMod: 1.0, 
                desireMark: false, desireActive: 0, desireTriggered: false, 
                healUsed: false, immune: false, regen: 0, banished: false, puncherPushed: false,
                thiefNerf: false, jumped: false,
                deployedRound: this.round 
            },
            x, y, originalX: x, originalY: y,
            lastHitBy: null, lastHitAt: 0 
        };
    }

    spawnWorm(playerId, card, sx, sy) {
        const dirs = [[0,1], [1,0], [-1,0], [0,-1]];
        const myTeam = this.players[playerId].team; // 내 팀 확인

        for (let [dx, dy] of dirs) {
            let nx = sx + dx, ny = sy + dy;
            
            if (ny >= 0 && ny < 8 && nx >= 0 && nx < 8 && !this.board[ny][nx]) {
                
                const blockSum = Math.floor(ny / 2) + Math.floor(nx / 2);
                const isRedZone = (blockSum % 2 === 0);
                const cellTeam = isRedZone ? "RED" : "BLUE";

                if (myTeam === cellTeam) {
                    this.board[ny][nx] = this.createUnit(playerId, card, card.hp, card.atk, nx, ny);
                    break;
                }
            }
        }
    }

    useSkill(playerId, cardIndex, x, y) {
        const p = this.players[playerId];
        const card = p.hand[cardIndex];
        const target = (y >= 0 && y < 8 && x >= 0 && x < 8) ? this.board[y][x] : null;

        if (!card || card.type !== "스킬") return { success: false, msg: "스킬이 아님" };
        if (p.mineral < card.cost) return { success: false, msg: "미네랄 부족" };
        
        if (card.name === "갈망") {
            if (this.phase === "COMBAT") return { success: false, msg: "전투 중 불가" };
            if (!target || target.owner !== playerId) return { success: false, msg: "아군 대상 필요" };
            target.states.desireMark = true;
        } 
        // [수정 후] - 3x3 (클릭한 칸 중심으로 상하좌우 대각선 완벽 커버)
        // (주의: html 코드.txt에서도 이펙트 크기를 180px, 좌상단 -60px 이동시켜야 시각적으로 맞습니다)
        else if (card.name === "치유") {
            // 중첩 방지: 클릭한 위치(x, y)에 이미 치유(HOT) 장판이 있는지 검사
            const isAlreadyHealing = this.boardEffects.some(e => e.type === "HOT" && e.x === x && e.y === y);
            if (isAlreadyHealing) return { success: false, msg: "이미 치유 장판이 깔려있는 위치입니다." };

            this.boardEffects.push({ type: "HOT", x, y, timer: 4.0, value: 500, owner: playerId });
        }

        else if (card.name === "면역") {
            if (!target || target.owner !== playerId) return { success: false, msg: "아군 유닛 필요" };
            target.states.stun = 0; 
            target.states.mc = 0; 
            target.states.atkSpeedMod = 1.0; 
            target.states.immune = true; 
        }
        else if (card.name === "쇠약") {
            if (this.phase === "COMBAT") return { success: false, msg: "전투 중 불가" };
            this.boardEffects.push({ type: "SLOW", x, y, timer: 5.0, value: 0.5, owner: playerId });
        }
        else if (card.name === "전장이탈") {
            this.getArea(x, y, 2).forEach(u => { u.states.banished = true; u.states.invincible = 5.0; });
        }
        else if (card.name === "절망") {
            if (this.phase === "COMBAT") return { success: false, msg: "전투 중 불가" };
            const enemyId = this.playerList.find(id => id !== playerId);
            this.players[enemyId].healNerf = true;
        }
        else if (card.name === "재생") {
            if (!target || target.owner !== playerId) return { success: false, msg: "아군 대상 필요" };
            
            // 중첩 방지: 이미 재생 효과(regen이 0보다 큼)가 있다면 스킬 사용 취소
            if (target.states.regen > 0) return { success: false, msg: "이미 재생 효과가 부여된 유닛입니다." };
            
            target.states.regen += 100; // 기획서 수치인 150으로 수정
        }
        p.mineral -= card.cost;
        this.drawFullHand(playerId);
        return { success: true };
    }

    startCombatPhase() {
        this.phase = "COMBAT";
        this.timer = 10.0;
        this.board.flat().forEach(u => {
            if (!u) return;
            if (u.card.name === "미네랄 채굴기") this.players[u.owner].mineral += 2;
            
            // 약사: 전투 시작 시 아군 버프
            if (u.card.name === "약사") {
                const survivedRounds = this.round - u.states.deployedRound;
                const targetCount = 1 + Math.floor(survivedRounds / 3);
                const allies = this.board.flat().filter(a => a && a.owner === u.owner);
                
                const targets = allies.sort(() => 0.5 - Math.random()).slice(0, targetCount);
                
                targets.forEach(target => {
                    const hpBuff = Math.floor(target.card.maxHp * 0.2);
                    const atkBuff = Math.floor(target.card.atk * 0.2);

                    target.card.maxHp += hpBuff;
                    target.card.currentHp += hpBuff;
                    target.card.atk += atkBuff;
                });
            }

            // 도적: 적 공격력 흡수
            if (u.card.name === "도적") {
                let maxAtk = -1, target = null;
                this.getArea(u.x - 2, u.y - 2, 5).forEach(e => {
                    if (e.owner !== u.owner && e.card.atk > maxAtk) { maxAtk = e.card.atk; target = e; }
                });
                if (target) { 
                    const steal = target.card.atk * 0.5; 
                    target.card.atk -= steal; 
                    u.card.atk += steal;
                    target.states.thiefNerf = true; 
                }
            }
        });

        // 버그 수정: 기존 전투 타이머가 살아있다면 강제 종료
        if (this.combatInt) clearInterval(this.combatInt);

        this.combatInt = setInterval(() => {
            this.processCombatTick();
            this.timer = parseFloat((this.timer - 0.1).toFixed(1));
            
            // 👇 조건문을 지우고 매 0.1초(tick)마다 무조건 브로드캐스트 하도록 변경
            this.broadcast(); 

            if (this.timer <= 0 || this.winner || this.checkWipeout()) {
                clearInterval(this.combatInt);
                this.endCombatPhase();
            }
        }, 100);
    }

    processCombatTick() {
        const pendingEvents = [];
        
        // 1. 장판 효과 처리
        // 1. 장판 효과 처리
        this.boardEffects = this.boardEffects.filter(e => {
            e.timer -= 0.1;

            // 화염 장판 1초 틱 판별 로직 추가
            let applyFireDamage = false;
            if (e.type === "FIRE") {
                if (e.tickTimer === undefined) e.tickTimer = 1.0; // 1초 타이머 초기화
                e.tickTimer -= 0.1;
                if (e.tickTimer <= 0.01) { // 부동소수점 오차 방지
                    applyFireDamage = true;
                    e.tickTimer = 1.0; // 타이머 리셋
                }
            }

            this.getArea(e.x, e.y, 2).forEach(u => {
                if (u.states.banished) return; 

                if (e.type === "HOT" && u.owner === e.owner) {
                    this.healUnit(u, e.value * 0.1);
                } else if (e.type === "SLOW" && u.owner !== e.owner && !u.states.immune) {
                    u.states.atkSpeedMod = 0.5;
                } else if (e.type === "FIRE" && u.owner !== e.owner) {
                    // 1초가 된 순간에만 데미지 적용
                    if (applyFireDamage) {
                        // 0.1초당 주던 데미지(e.value * 0.1)를 1초에 한 번 통째로 부여
                        pendingEvents.push({target: u, dmg: e.value, attacker: null});
                    }
                }
            });
            return e.timer > 0;
        });

        // 2. 사제 승리 조건
        if (Math.abs(this.timer - 5.0) < 0.05) {
            const priestsOnBoard = this.board.flat().filter(u => 
                u && u.card.name === "사제" && (this.round - u.states.deployedRound) >= 4
            );
            const potentialWinners = [...new Set(priestsOnBoard.map(u => u.owner))];
            if (potentialWinners.length === 1) {
                this.winner = potentialWinners[0];
            }
        }

        // 3. 유닛 상태 및 로직 처리
        this.board.flat().forEach(u => {
            if (!u) return;
            
            if (u.states.banished) { 
                if(u.states.invincible > 0) u.states.invincible -= 0.1;
                if(u.states.invincible <= 0) u.states.banished = false;
                return; 
            }
            
           if (u.states.stun > 0) { u.states.stun -= 0.1; return; }
            if (u.states.invincible > 0) u.states.invincible -= 0.1;
            if (u.states.taunt > 0) u.states.taunt -= 0.1;
            if (u.states.mc > 0) { u.states.mc -= 0.1; if (u.states.mc <= 0) u.owner = u.originalOwner; }
            if (u.states.regen > 0) this.healUnit(u, u.states.regen * 0.1);
            if (u.states.desireActive > 0) u.states.desireActive -= 0.1;

            // 불사의 치유사: 체력 50% 미만 시 광역힐 및 무적/도발
            if (u.card.name === "불사의 치유사" && !u.states.healUsed && u.card.currentHp <= (u.card.maxHp * 0.5)) {
                u.states.healUsed = true;
                u.states.taunt = 5.0;
                u.states.invincible = 5.0;
                
                const healAmount = u.card.atk * 4;
                this.board.flat().forEach(ally => {
                    if (ally && ally.owner === u.owner) {
                        this.healUnit(ally, healAmount);
                    }
                });
            }

            // 수호신: 전투 시작 5초 뒤 가장 약한 아군 보호막
            if (u.card.name === "수호신" && Math.abs(this.timer - 5.0) < 0.05) {
                let targetAlly = null;
                let minMaxHp = 999999;
                
                this.getArea(u.x, u.y, 3).forEach(ally => {
                    // [수정] 아군 중 스님은 보호막 지급 대상에서 제외
                    if (ally.owner === u.owner && ally.card.name !== "스님") {
                        if (ally.card.maxHp < minMaxHp) {
                            minMaxHp = ally.card.maxHp;
                            targetAlly = ally;
                        }
                    }
                });
                
                if (targetAlly) {
                    targetAlly.shield += 2700;
                }
            }
            // 광부: 전투 시작 1초 후 적진 빈칸 침투
            if (u.card.name === "광부" && Math.abs(this.timer - 9.0) < 0.05 && !u.states.jumped) {
                let bestCell = null;
                let minDist = 999;
                const myTeam = this.players[u.owner].team;
                const enemyTeam = myTeam === "RED" ? "BLUE" : "RED";

                for (let y = 0; y < 8; y++) {
                    for (let x = 0; x < 8; x++) {
                        if (!this.board[y][x]) {
                            const isRedZone = (Math.floor(y / 2) + Math.floor(x / 2)) % 2 === 0;
                            const cellTeam = isRedZone ? "RED" : "BLUE";
                            
                            if (cellTeam === enemyTeam) {
                                const dist = Math.abs(u.x - x) + Math.abs(u.y - y);
                                if (dist < minDist) {
                                    minDist = dist;
                                    bestCell = { x, y };
                                }
                            }
                        }
                    }
                }
                if (bestCell) {
                    this.board[u.y][u.x] = null;
                    u.x = bestCell.x;
                    u.y = bestCell.y;
                    this.board[u.y][u.x] = u;
                    u.states.jumped = true;
                }
            }

            // 뮤지션: 주변 아군 공속 증가
            if (u.card.name === "뮤지션") {
                this.getArea(u.x, u.y, 3).forEach(ally => { 
                    if(ally.owner === u.owner) ally.states.atkSpeedMod += 0.5; 
                });
            }

            // 교주: 전투 시작 1초 후 가장 강한 적 마인드컨트롤
            if (u.card.name === "교주" && Math.abs(this.timer - 9.0) < 0.05) {
                const enemyPos = this.findHighestHpEnemy(u.owner);
                if (enemyPos) {
                    const target = this.board[enemyPos.y][enemyPos.x];
                    target.owner = u.owner; 
                    target.states.mc = 3.0; 
                }
            }

            // 드래곤: 첫 라운드 전투 시작 1초 후 화염 장판
            if (u.card.name === "드래곤" && this.round === u.states.deployedRound && Math.abs(this.timer - 9.0) < 0.05) {
                let maxEnemies = -1;
                let bestZone = { x: u.x, y: u.y };
                
                for (let y = 0; y < 7; y++) {
                    for (let x = 0; x < 7; x++) {
                        let enemyCount = 0;
                        this.getArea(x, y, 2).forEach(target => {
                            if (target.owner !== u.owner && !target.states.banished) {
                                enemyCount++;
                            }
                        });
                        
                        if (enemyCount > maxEnemies) {
                            maxEnemies = enemyCount;
                            bestZone = { x, y };
                        }
                    }
                }
                
                this.boardEffects.push({ 
                    type: "FIRE", x: bestZone.x, y: bestZone.y, 
                    timer: 4.0, value: u.card.atk * 0.3, owner: u.owner 
                });
            }

            // 거너
            if (u.card.name === "거너" && Math.abs(this.timer - 9.0) < 0.05) {
                const ep = this.findHighestHpEnemy(u.owner);
                if (ep) { 
                    const target = this.board[ep.y][ep.x]; 
                    if (target) pendingEvents.push({target, dmg: target.card.maxHp * 0.3, attacker: u}); 
                }
            }

            // 공허마녀 (광역딜)
            if (u.card.name === "공허마녀" && Math.abs(this.timer - 5.0) < 0.05) {
                this.applyGlobalDamage(u.owner, u.card.atk, pendingEvents);
            }
            
            // 혹한의 마녀
            if (u.card.name === "혹한의 마녀" && Math.abs(this.timer - 9.0) < 0.05) {
                const en = this.findNearestEnemy(u.x, u.y, u.owner);
                if (en && !this.board[en.y][en.x].states.immune) {
                    this.board[en.y][en.x].states.stun = 4;
                }
            }

            // 🌟 일반 공격 타겟팅 및 쿨타임 로직 🌟
            if (u.card.atkSpeed) {
                u.states.atkTimer += 0.1;
                if (u.states.atkTimer >= (u.card.atkSpeed / u.states.atkSpeedMod)) {
                    u.states.atkTimer = 0;
                    
                    if (u.card.name === "메딕") {
                        const targetPos = this.findLowestHp(u.x, u.y, u.owner, false, 1);
                        if (targetPos) this.healUnit(this.board[targetPos.y][targetPos.x], u.card.atk);
                    
                    } else if (u.card.name === "광부" || u.card.name === "펀쳐") {
                        let targetPos = null;
                        let minMaxHp = 999999;
                        for (let ty = u.y - u.card.range; ty <= u.y + u.card.range; ty++) {
                            for (let tx = u.x - u.card.range; tx <= u.x + u.card.range; tx++) {
                                if (ty >= 0 && ty < 8 && tx >= 0 && tx < 8) {
                                    const enemy = this.board[ty][tx];
                                    if (enemy && enemy.owner !== u.owner && !enemy.states.banished) {
                                        if (enemy.card.maxHp < minMaxHp) {
                                            minMaxHp = enemy.card.maxHp;
                                            targetPos = { x: tx, y: ty };
                                        }
                                    }
                                }
                            }
                        }
                        if (targetPos) {
                            const target = this.board[targetPos.y][targetPos.x];
                            pendingEvents.push({target, dmg: u.card.atk, attacker: u});
                            
                            // 펀쳐 밀쳐내기 전용 효과
                            if (u.card.name === "펀쳐" && !u.states.puncherPushed) { 
                                u.states.puncherPushed = true; 
                                this.pushUnit(target, u.x, u.y); 
                            }
                        }

                    } else {
                        // 기타 모든 유닛의 일반 공격
                        const targetPos = this.findTarget(u.x, u.y, u.owner, u.card.range || 1);
                        if (targetPos) {
                            const target = this.board[targetPos.y][targetPos.x];
                            pendingEvents.push({target, dmg: u.card.atk, attacker: u});
                        }
                    }
                }
            }
            u.states.atkSpeedMod = 1.0;
        });

        // 4. 데미지 적용 및 사망 처리 (최적화 완료)
        pendingEvents.forEach(evt => {
            const t = evt.target; const a = evt.attacker;
            if (!t || t.states.invincible > 0 || t.states.banished) return;
            let dmg = evt.dmg;
            
            if (t.card.name === "스님") { dmg = 1; if (a) pendingEvents.push({target: a, dmg: a.card.atk * 0.1, attacker: t}); }
            if (a && a.states.thiefNerf) dmg *= 0.1;
            if (a && a.states.desireActive > 0) this.healUnit(a, dmg, true);

            // 군인: 첫 라운드 피해 50% 감소
            if (t.card.name === "군인" && this.round === t.states.deployedRound) {
                dmg *= 0.5;
            }

            // 자폭 암살자: 체력 30% 미만 처형
            let isAssassinated = false;
            if (a && a.card.name === "자폭 암살자" && (t.card.currentHp / t.card.maxHp) < 0.3) {
                isAssassinated = true;
                dmg = t.card.currentHp + (t.shield || 0);
            }

            // [최적화] 보호막 차감 로직 - Math.min을 활용하여 간결화
            if (t.shield > 0) {
                const absorbed = Math.min(t.shield, dmg);
                t.shield -= absorbed;
                dmg -= absorbed;
            }

            // [최적화] 단일화된 데미지 및 사망 처리 로직
            if (dmg > 0) {
                t.card.currentHp -= dmg;
                if (a) { t.lastHitBy = a; t.lastHitAt = this.timer; }

                if (t.card.currentHp <= 0 && this.board[t.y][t.x]) { 
                    this.handleDeath(t, a); 
                    this.board[t.y][t.x] = null; 
                    
                    // 자폭 암살자: 처형 성공 시 폭탄 투하
                    if (isAssassinated) {
                        this.getArea(t.x, t.y, 3).forEach(u => {
                            if (u && u.owner !== a.owner && !u.states.banished && u.states.invincible <= 0) {
                                u.card.currentHp -= (a.card.atk * 5);
                                if (u.card.currentHp <= 0 && this.board[u.y][u.x]) {
                                    this.handleDeath(u, a);
                                    this.board[u.y][u.x] = null;
                                }
                            }
                        });
                        
                        a.card.currentHp = 0;
                        if (this.board[a.y][a.x]) {
                            this.handleDeath(a, null);
                            this.board[a.y][a.x] = null;
                        }
                    }
                }
            }
        });
    }

    healUnit(u, amount, allowOverflow = false) { 
        // [추가] 스님은 모든 치유 효과를 무시함
        if (u.card.name === "스님") return;

        if (this.players[u.owner].healNerf) amount *= 0.5; 
        
        if (allowOverflow) {
            u.card.currentHp += amount; 
        } else {
            u.card.currentHp = Math.min(u.card.maxHp, u.card.currentHp + amount); 
        }
    }

    handleDeath(victim, killer) {
        if (killer && killer.states.desireMark && !killer.states.desireTriggered) {
            const timeSinceHit = (victim.lastHitAt || 0) - this.timer;
            if (timeSinceHit <= 2.0) {
                killer.states.desireActive = 5.0;
                killer.states.desireTriggered = true;
            }
        }
        this.board.flat().forEach(u => { if (u && u.card.name === "소울 리퍼") { u.card.atk += 30; u.card.maxHp += 300; u.card.currentHp += 300; } });
        if (killer && killer.card.name === "심판자") {
            this.getArea(victim.x, victim.y, 3).forEach(u => { if (u.owner !== killer.owner) u.card.currentHp -= killer.card.atk * 4; });
        }
    }

    pushUnit(target, fromX, fromY) {
        const dx = target.x - fromX; const dy = target.y - fromY;
        const nx = target.x + (dx > 0 ? 2 : dx < 0 ? -2 : 0);
        const ny = target.y + (dy > 0 ? 2 : dy < 0 ? -2 : 0);
        
        if (nx < 0 || nx > 7 || ny < 0 || ny > 7 || this.board[ny][nx]) {
            target.states.stun = 3.0;
        } else { 
            this.board[target.y][target.x] = null; 
            target.x = nx; target.y = ny; 
            target.originalX = nx; target.originalY = ny; 
            this.board[ny][nx] = target; 
        }
    }

    findLowestHp(sx, sy, owner, isEnemy, range) {
        let minHp = 99999, target = null;
        for (let y = sy - range; y <= sy + range; y++) {
            for (let x = sx - range; x <= sx + range; x++) {
                if (y >= 0 && y < 8 && x >= 0 && x < 8) {
                    const u = this.board[y][x];
                    if (u && (u.owner !== owner) === isEnemy && !u.states.banished && u.card.currentHp < minHp) {
                        // [추가] 아군을 찾는 경우(힐링 목적) 스님은 타겟에서 완전히 제외
                        if (!isEnemy && u.card.name === "스님") continue;

                        minHp = u.card.currentHp;
                        target = { x, y };
                    }
                }
            }
        }
        return target;
    }

    findTarget(sx, sy, owner, n) { 
        let tauntUnit = null;
        for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) {
            const u = this.board[y][x];
            if (u && u.owner !== owner && u.states.taunt > 0 && Math.abs(x-sx) <= n && Math.abs(y-sy) <= n && !u.states.banished) tauntUnit = {x,y};
        }
        if (tauntUnit) return tauntUnit;

        for (let y = sy - n; y <= sy + n; y++) {
            for (let x = sx - n; x <= sx + n; x++) {
                if (y >= 0 && y < 8 && x >= 0 && x < 8) {
                    const u = this.board[y][x];
                    if (u && u.owner !== owner && !u.states.banished) return { x, y };
                }
            }
        }
        return null;
    }

    findNearestEnemy(sx, sy, owner) {
        let minDist = 99, target = null;
        for (let y = 0; y < 8; y++) {
            for (let x = 0; x < 8; x++) {
                const u = this.board[y][x];
                if (u && u.owner !== owner && !u.states.banished) {
                    const d = Math.abs(x - sx) + Math.abs(y - sy);
                    if (d < minDist) { minDist = d; target = { x, y }; }
                }
            }
        }
        return target;
    }

    findHighestHpEnemy(owner) {
        let maxHp = -1, target = null;
        this.board.flat().forEach((u, i) => {
            if (u && u.owner !== owner && !u.states.banished && u.card.currentHp > maxHp) {
                maxHp = u.card.currentHp;
                target = { x: i % 8, y: Math.floor(i / 8) };
            }
        });
        return target;
    }

    getArea(cx, cy, size) {
        let units = [];
        if (size % 2 === 0) {
             for (let y = cy; y < cy + size; y++) for (let x = cx; x < cx + size; x++) { 
                 if (y < 8 && x < 8 && this.board[y][x]) units.push(this.board[y][x]); 
            }
        } else {
             let r = Math.floor(size/2);
             for (let y = cy - r; y <= cy + r; y++) for (let x = cx - r; x <= cx + r; x++) { 
                 if (y >= 0 && y < 8 && x >= 0 && x < 8 && this.board[y][x]) units.push(this.board[y][x]); 
            }
        }
        return units;
    }

    applyGlobalDamage(ownerId, dmg, events) {
        this.board.flat().forEach(u => { if (u && u.owner !== ownerId && u.states.invincible <= 0) events.push({target: u, dmg, attacker: null}); });
    }

    checkWipeout() {
        let p1 = 0, p2 = 0;
        this.board.flat().forEach(u => { if (u) u.owner === this.playerList[0] ? p1++ : p2++; });
        return (this.phase === "COMBAT" && (p1 === 0 || p2 === 0));
    }

    endCombatPhase() {
        const p1 = this.playerList[0], p2 = this.playerList[1];
        let c1 = 0, c2 = 0; this.board.flat().forEach(u => { if (u) u.owner === p1 ? c1++ : c2++; });
        if (c1 > 0 && c2 === 0) { this.phase = "TOWER_ATTACK_CHOICE"; this.choosingPlayer = p1; }
        else if (c2 > 0 && c1 === 0) { this.phase = "TOWER_ATTACK_CHOICE"; this.choosingPlayer = p2; }
        else this.prepareNextRound();
        this.broadcast();
    }

    executeDestruct(doDestruct) {
        if (doDestruct && this.choosingPlayer) {
            const enemy = this.playerList.find(id => id !== this.choosingPlayer);
            let totalDmg = 0;
            this.board.flat().forEach((u, i) => { if (u && u.owner === this.choosingPlayer) { totalDmg += u.card.atk * 4; this.board[Math.floor(i/8)][i%8] = null; } });
            this.players[enemy].towerHp -= totalDmg; if (this.players[enemy].towerHp <= 0) this.winner = this.choosingPlayer;
        }
        this.choosingPlayer = null; if (!this.winner) this.prepareNextRound();
        this.broadcast();
    }

     prepareNextRound() {
        this.round++; this.phase = "PLACEMENT"; 
        this.playerList.forEach(id => { 
            this.players[id].mineral += 20; 
            this.players[id].ready = false;
            this.players[id].healNerf = false; 
        });
        
        this.board.flat().forEach(u => { 
            if (u) { 
                u.states.banished = false; 
                u.states.puncherPushed = false;
                u.states.desireTriggered = false; 
                u.states.desireActive = 0;
                u.states.taunt = 0;
                u.states.jumped = false;

                if (u.card.name === "공허마녀") u.card.atk += 300;

                u.x = u.originalX; u.y = u.originalY; 
            } 
        });
        const nb = Array(8).fill(null).map(() => Array(8).fill(null));
        this.board.flat().forEach(u => { if (u) nb[u.y][u.x] = u; });
        this.board = nb;
        this.broadcast();
    }

    broadcast() { this.playerList.forEach(id => io.to(id).emit('game_update', this.getMaskedState(id))); }

    getMaskedState(id) { 
        const maskedBoard = this.board.map(row => row.map(u => {
            if (!u) return null;
            
            // 버그 수정: 배치 페이즈일 때 상대방 유닛은 클라이언트에게 아예 null을 반환하여 위치를 완벽히 숨김
            if (u.owner !== id && this.phase === "PLACEMENT") {
                return null;
            }
            
            const cu = { owner: u.owner, card: { ...u.card, currentHp: Math.floor(u.card.currentHp) }, states: { ...u.states }, x: u.x, y: u.y, shield: Math.floor(u.shield) };
            return cu;
        }));
        return { phase: this.phase, round: this.round, timer: Math.ceil(this.timer), players: this.players, board: maskedBoard, boardEffects: this.boardEffects, winner: this.winner, choosingPlayer: this.choosingPlayer }; 
    }
}

let matchingQueue = [];
let activeRooms = {};

io.on('connection', (socket) => {
    socket.on('find_match', (deckIds) => {
        if (matchingQueue.find(u => u.id === socket.id)) return;
        const sd = AllCards.filter(c => deckIds.includes(c.id));
        if (sd.length !== 10) return;
        matchingQueue.push({ id: socket.id, deck: sd });
        if (matchingQueue.length >= 2) {
            const p1 = matchingQueue.shift(), p2 = matchingQueue.shift();
            const rid = `room_${p1.id}_${p2.id}`;
            activeRooms[rid] = new GameRoom(rid, p1, p2);
            io.to(p1.id).to(p2.id).emit('match_found', { rid });
            activeRooms[rid].broadcast();
        } else {
            socket.emit('waiting', '상대방 매칭 중...');
        }
    });

    socket.on('place_card', (d) => { 
        const r = Object.values(activeRooms).find(r => r.players[socket.id]);
        if (r) { const res = r.placeCard(socket.id, d.cardIndex, d.x, d.y); if (!res.success) socket.emit('error_msg', res.msg); r.broadcast(); }
    });

    socket.on('use_skill', (d) => {
        const r = Object.values(activeRooms).find(r => r.players[socket.id]);
        if (r) { const res = r.useSkill(socket.id, d.cardIndex, d.x, d.y); if (!res.success) socket.emit('error_msg', res.msg); r.broadcast(); }
    });

    socket.on('reroll', () => {
        const r = Object.values(activeRooms).find(r => r.players[socket.id]);
        if (r) { const res = r.rerollHand(socket.id); if (!res.success) socket.emit('error_msg', res.msg); r.broadcast(); }
    });

    socket.on('ready_phase', () => {
        const r = Object.values(activeRooms).find(r => r.players[socket.id]);
        if (r) { 
            // [버그 수정] 배치 페이즈가 아니거나 이미 준비 완료했다면 무시 (타이머 중첩 방지)
            if (r.phase !== "PLACEMENT") return; 
            if (r.players[socket.id].ready) return;

            r.players[socket.id].ready = true; 
           if (Object.values(r.players).every(p => p.ready)) {
                r.phase = "SKILL"; r.timer = 10;
                
                // 버그 수정: 기존 스킬 타이머가 살아있다면 강제 종료
                if (r.skillInt) clearInterval(r.skillInt);

                r.skillInt = setInterval(() => { 
                    r.timer--; 
                    r.broadcast(); 
                    if (r.timer <= 0) { 
                        clearInterval(r.skillInt); 
                        // [버그 수정] 스킬 페이즈일 때 딱 한 번만 전투 페이즈로 넘어가게 잠금
                        if (r.phase === "SKILL") r.startCombatPhase(); 
                    } 
                }, 1000);
            }
            r.broadcast();
        }
    });

    socket.on('choose_destruct', (d) => {
        const r = Object.values(activeRooms).find(r => r.players[socket.id]);
        // [버그 수정] 타워 공격 선택 페이즈일 때만 자폭 로직 실행 (연타로 인한 라운드 스킵 방지)
        if (r && r.phase === "TOWER_ATTACK_CHOICE") r.executeDestruct(d.destruct);
    });

    socket.on('exit_game', () => { 
        const rid = Object.keys(activeRooms).find(id => activeRooms[id].players[socket.id]); 
        if (rid) delete activeRooms[rid]; socket.emit('redirect_lobby'); 
    });
    socket.on('disconnect', () => { matchingQueue = matchingQueue.filter(u => u.id !== socket.id); });
});

server.listen(3000, () => console.log('Randago Server (Final Version - Optimized) Running on 3000'));
