import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Welcome } from './welcome/welcome';
import { Teacher } from './teacher/teacher';
import { IntroSceneComponent} from './intro-scene/intro-scene';
import { FirstScene} from './first-scene/first-scene';
import { SecondScene} from './second-scene/second-scene';
import { ThirdScene} from './third-scene/third-scene';

const routes: Routes = [
  { path: '', component: Welcome },
  { path: 'teacher', component: Teacher },
  { path: 'welcome', component: Welcome},
  { path: 'intro-scene', component: IntroSceneComponent },
  { path: 'first-scene', component: FirstScene },
  { path: 'second-scene', component: SecondScene },
  { path: 'third-scene', component: ThirdScene }

];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
