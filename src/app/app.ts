import { Component } from '@angular/core';
import { Hero } from './hero/hero';
import { About } from './about/about';
import { Skills } from './skills/skills';
import { Projects } from './projects/projects';
import { Contact } from './contact/contact';
import { Education } from './education/education';
import { Header } from './header/header';
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
   Hero,
   About,
   Skills,
   Projects,
   Contact,
   Education,
   Header
  ],
  templateUrl: './app.html'
})
export class App {}
