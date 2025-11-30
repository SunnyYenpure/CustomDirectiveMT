import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { CssHighliterdirectiveDirective } from './shared/directives/css-highliterdirective.directive';
import { RenderedirectivesDirective, RenderedirectivesDirective1, } from './shared/directives/renderedirectives.directive';
import { RendrercssHighDirective6 } from './shared/directives/rendererhigh.directive';
import { ToLowercaseDirective } from './shared/directives/to-lowercase.directive';
import { CreditCardDirective } from './shared/directives/credit-card.directive';
// import { RendererhighDirective } from './shared/directives/rendererhigh.directive';


@NgModule({
  declarations: [
    AppComponent,
    CssHighliterdirectiveDirective,
    RenderedirectivesDirective,
    RenderedirectivesDirective1,
    RendrercssHighDirective6,
    ToLowercaseDirective,
    CreditCardDirective
    // RendererhighDirective,
    // RenderedirectivesDirective2
  ],
  imports: [
    BrowserModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
