import { Component } from '@angular/core';
import { MainPresentation } from '../main-presentation/main-presentation';
import { AboutMe } from '../about-me/about-me';
import { MySkills } from '../my-skills/my-skills';
import { PortfolioC } from '../portfolio-c/portfolio-c';
import { OpinionsSlider } from '../opinions-slider/opinions-slider';
import { FormMail } from '../form-mail/form-mail';
import { Footer } from '../footer/footer';

@Component({
  selector: 'app-home',
  imports: [MainPresentation, AboutMe, MySkills, PortfolioC, OpinionsSlider, FormMail, Footer],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {}
