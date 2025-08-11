// gameState.js - Menangani state dan score game
export class GameState {
  constructor() {
    this.driftScore = 0;
    this.lastDriftTime = 0;
    this.isDoubleDrift = false;
    this.scoreDiv = this.createScoreDisplay();
  }

  createScoreDisplay() {
    const scoreDiv = document.createElement('div');
    scoreDiv.style.position = 'absolute';
    scoreDiv.style.top = '10px';
    scoreDiv.style.left = '10px';
    scoreDiv.style.color = 'white';
    scoreDiv.style.fontSize = '24px';
    scoreDiv.style.fontFamily = 'Arial, sans-serif';
    scoreDiv.style.textShadow = '2px 2px 4px rgba(0,0,0,0.8)';
    scoreDiv.innerText = 'Drift Score: 0';
    document.body.appendChild(scoreDiv);
    return scoreDiv;
  }

  updateDriftScore(speed, isDrifting) {
    if (isDrifting && Math.abs(speed) > 0.1) {
      this.driftScore += Math.abs(speed * 2);
      this.scoreDiv.innerText = 'Drift Score: ' + Math.floor(this.driftScore);
    }
  }

  checkDoubleDrift(isDrifting, currentTime) {
    if (isDrifting && currentTime - this.lastDriftTime < 300) {
      this.isDoubleDrift = true;
    } else {
      this.isDoubleDrift = false;
    }
    if (isDrifting) this.lastDriftTime = currentTime;
    
    return this.isDoubleDrift;
  }
}