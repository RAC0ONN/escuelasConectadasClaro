import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { Router } from '@angular/router';

interface Dialogue {
  speaker: string;
  text: string;
  isCurious?: boolean;
}

@Component({
  selector: 'app-second-scene',
  standalone: false,
  templateUrl: './second-scene.html',
  styleUrls: ['./second-scene.css'],
})
export class SecondScene implements OnInit {
  constructor(private router: Router) {}
  @ViewChild('dialogueText', { static: false }) dialogueText!: ElementRef<HTMLParagraphElement>;
  @ViewChild('dialogueBubble', { static: false }) dialogueBubble!: ElementRef<HTMLDivElement>;
  @ViewChild('nextButton', { static: false }) nextButton!: ElementRef<HTMLButtonElement>;

  dialogues: Dialogue[] = [
    {
      speaker: 'Nuestro narrador invisible:',
      text: '¡LO LOGRASTE! 🌟 La escuela ahora está conectada🎉. Ahora todos los niños y niñas pueden estar en esa gran telaraña llamada Internet y pueden aprender muchas cosas nuevas.'
    },
    {
      speaker: 'Susanita:',
      text: '🤓¿Sabías que más de 360 mil estudiantes como ellos ya están aprendiendo con ayuda un programa llamado Escuelas Conectadas por una empresa increible llamada "Claro"✨? quienes tejen esta telearaña gigante para que todoos los niños en nuestro país accedan a este Internet',
      isCurious: true
    },
    {
      speaker: 'Susanita:',
      text: 'Yy hay escuelas conectadas en 27 departamentos🤯 y 84 municipios¡Eso es muchísimoo!...Sabias que un departamento es como una caja grande donde viven muchas personas y un municipio es una caja más pequeña dentro de esa caja grande y es la manera en la se divide nuestro país?',
      isCurious: true
    },
    {
      speaker: 'Bruji:',
      text: '🤓Además, gracias a esta conexión, el 59% usa internet en clases de informática y el 16% en proyectos especiales yy ¡Para el 84% de todos el internet es muy importante para estudiar!',
      isCurious: true
    },
    {
      speaker: 'Susanita:',
      text: '¡Guau! 🌈 entonces Claro no somo conecta el Internet que conecta nuestras computadoras…...CONECTA TODOS NUESTROS SUEÑOS! 😁'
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

    this.isTyping = true;
    dialogueTextEl.innerHTML = dialogueTextEl.innerHTML;
    let i = 0;
    const speed = 25;

    const cleanText = text.replace(/<[^>]*>/g, '');

    const typingInterval = setInterval(() => {
      if (i < cleanText.length) {
        dialogueTextEl.innerHTML = `<strong>${this.dialogues[this.currentDialogue].speaker}</strong> ` +
          text.substring(0, i + 1);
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

    if (this.currentDialogue < this.dialogues.length - 1) {
      this.currentDialogue++;
      this.showDialogue();
    } else {
      const dialogueTextEl = this.dialogueText.nativeElement;
      const nextBtn = this.nextButton.nativeElement;
      nextBtn.style.display = 'none';
      dialogueTextEl.innerHTML = '🚀 ¡Ahora vamos a la siguiente aventura!';

      setTimeout(() => {
        this.goToThirdScene();
      }, 3000);
    }
  }

  goToThirdScene(): void {
    this.router.navigate(['/third-scene']);
  }


}
