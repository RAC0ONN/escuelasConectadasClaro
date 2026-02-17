import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { Router } from '@angular/router';

interface Dialogue {
  speaker: string;
  text: string;
}

@Component({
  selector: 'app-third-scene',
  templateUrl: './third-scene.html',
  styleUrls: ['./third-scene.css'],
})
export class ThirdScene implements OnInit {
  constructor(private router: Router) {}

  @ViewChild('dialogueText', { static: false })
  dialogueText!: ElementRef<HTMLParagraphElement>;
  @ViewChild('dialogueBubble', { static: false })
  dialogueBubble!: ElementRef<HTMLDivElement>;
  @ViewChild('nextButton', { static: false })
  nextButton!: ElementRef<HTMLButtonElement>;

  dialogues: Dialogue[] = [
    { speaker: 'Susanita', text: 'Y ahora que ayudamos a conectar la escuela, ¿qué aprendimos hoy????' },
    { speaker: 'Susanita', text: 'El internet nos conecta, nos ayuda a aprender y a comunicarnos con el mundo😁' },
    { speaker: 'Bruji', text: 'Que todos los niños y niñas merecen las mismas oportunidades.' },
    { speaker: 'Susanita', text: 'Yy que cuando estamos conectados… ¡podemos cambiar el mundo! 🌍💗' },
    { speaker: 'Bruji', text: '¡Gracias, espero que te hayas divertido y aprendido mucho!' },
    { speaker: 'Susanita & Bruji', text: '¡Recuerda! El internet es la graaan telaraña que nos conecta y Claro la teje 💖 HASTA PRONTO!!' },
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
    this.typeDialogue(`<strong>${dialogue.speaker}:</strong> ${dialogue.text}`);
  }

  typeDialogue(text: string) {
    const dialogueTextEl = this.dialogueText.nativeElement;
    const nextBtn = this.nextButton.nativeElement;

    this.isTyping = true;
    let i = 0;
    const speed = 25;

    const typingInterval = setInterval(() => {
      if (i < text.length) {
        dialogueTextEl.innerHTML = text.substring(0, i + 1);
        i++;
      } else {
        clearInterval(typingInterval);
        this.isTyping = false;
        nextBtn.style.display = 'inline-block';
      }
    }, speed);
  }

  nextDialogue() {
    if (this.isTyping) return;

    const nextBtn = this.nextButton.nativeElement;
    nextBtn.style.display = 'none';

    if (this.currentDialogue < this.dialogues.length - 1) {
      this.currentDialogue++;
      this.showDialogue();
    } else {
      const dialogueTextEl = this.dialogueText.nativeElement;
      dialogueTextEl.innerHTML = '💫 ¡Gracias por acompañarnos en esta aventura! 💫';
      setTimeout(() => {
        this.goToWelcome();
      }, 3000);
    }
  }

  goToWelcome() {
    this.router.navigate(['/welcome']);
  }
}
