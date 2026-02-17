import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { Router } from '@angular/router';

interface Dialogue {
  speaker: string;
  text: string;
}

@Component({
  selector: 'app-first-scene',
  standalone: false,
  templateUrl: './first-scene.html',
  styleUrls: ['./first-scene.css'],
})
export class FirstScene implements OnInit {
  constructor(private router: Router) {}
  @ViewChild('dialogueText', { static: false }) dialogueText!: ElementRef<HTMLParagraphElement>;
  @ViewChild('dialogueBubble', { static: false }) dialogueBubble!: ElementRef<HTMLDivElement>;
  @ViewChild('nextButton', { static: false }) nextButton!: ElementRef<HTMLButtonElement>;
  @ViewChild('magicButton', { static: false }) magicButton!: ElementRef<HTMLButtonElement>;

  dialogues: Dialogue[] = [
    {
      speaker: 'Nuestro narrador invisible:',
      text: 'Susanita llega a una escuela de un pueblito donde no hay internet😥, pero...¿Por qué es malo? ¿Qué pasa si no hay? Imagina una gran telaraña que conecta a todos porque estamos en ella, nos permite hacer muchas cosas, ver videos, jugar y hasta aprender cosas nuevas. Es una puerta para descubrir el mundo, pero aun así debes hablar con un adulto si ves algo que no te gusta o te preocupa, pero bueno...¿Y si no tenemos internet? Pues perdemos todas esas maravillosas cosas, ¿no te querrás perder eso verdad?'
    },
    {
      speaker: 'Susanita',
      text: 'Oh no 😢, sin internet es difícil aprender sobre el mundo. ¡Pero no se preocupen! Vamos a ayudar a conectar esta escuela'
    },
    {
      speaker: 'Bruji',
      text: '¡Necesitamos encontrar el elemento faltante de los 3 elementos mágicos de la conexión!... ⚡ El cable, el router brillante y la señal de las estrellas 🌟... sabias que el router es como cuando lavas ropa y ahora tienes que separarla por dueños?, bueno, el router hace eso en el mundo de el internet'
    },
    {
      speaker: 'Susanita',
      text: '¿Me ayudas a encontrarlos?  Busca dónde esta el cable que nos falta'
    }
  ];

  currentDialogue = 0;
  isTyping = false;

  ngOnInit(): void {
    setTimeout(() => {
      this.showDialogue();
      this.dialogueBubble.nativeElement.classList.add('show');
    }, 300);
  }

  showDialogue() {
    if (this.isTyping) return;
    const dialogue = this.dialogues[this.currentDialogue];
    const dialogueTextEl = this.dialogueText.nativeElement;

    dialogueTextEl.innerHTML = `<strong>${dialogue.speaker}</strong> `;
    this.typeDialogue(dialogue.text);
  }

  typeDialogue(text: string) {
    const dialogueTextEl = this.dialogueText.nativeElement;
    const nextBtn = this.nextButton.nativeElement;
    const magicBtn = this.magicButton.nativeElement;

    this.isTyping = true;
    dialogueTextEl.innerHTML = dialogueTextEl.innerHTML;
    let i = 0;
    const speed = 25;

    const typingInterval = setInterval(() => {
      if (i < text.length) {
        dialogueTextEl.innerHTML += text.charAt(i);
        i++;
      } else {
        clearInterval(typingInterval);
        this.isTyping = false;

        if (this.currentDialogue === this.dialogues.length - 1) {
          nextBtn.style.display = 'none';
          this.showMagicButton();
        } else {
          nextBtn.style.display = 'inline-block';
          magicBtn.style.display = 'none';
        }
      }
    }, speed);
  }

  nextDialogue() {
    if (this.isTyping) return;
    if (this.currentDialogue < this.dialogues.length - 1) {
      this.currentDialogue++;
      this.showDialogue();
    }
  }

  showMagicButton() {
    const magicBtn = this.magicButton.nativeElement;
    this.setRandomMagicButtonPosition();

    magicBtn.style.display = 'block';
    magicBtn.classList.remove('pop');
    void magicBtn.offsetWidth;
    magicBtn.classList.add('pop');

    console.log('✨ Botón mágico mostrado en posición aleatoria');
  }

  setRandomMagicButtonPosition() {
    const magicBtn = this.magicButton.nativeElement;

    const screenWidth = window.innerWidth;
    const screenHeight = window.innerHeight;
    const btnWidth = 200;
    const btnHeight = 200;
    const margin = 40;

    const randomX = Math.random() * (screenWidth - btnWidth - margin * 2) + margin;
    const randomY = Math.random() * (screenHeight - btnHeight - margin * 2) + margin;

    magicBtn.style.left = `${randomX}px`;
    magicBtn.style.top = `${randomY}px`;
  }

  onMagicFound() {
    const dialogueTextEl = this.dialogueText.nativeElement;
    const magicBtn = this.magicButton.nativeElement;
    magicBtn.style.display = 'none';
    dialogueTextEl.innerHTML = '🎉 ¡MUY BIEN! Has encontrado todo. Vamos a conectar la escuela...';
    setTimeout(() => {
      this.goToSecondScene();
    }, 3000);
  }
  goToSecondScene(): void {
    this.router.navigate(['/second-scene']);
  }
}
