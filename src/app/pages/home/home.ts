import { Component, afterEveryRender, afterNextRender, effect, signal } from '@angular/core';
import { Title } from '../../components/title/title';

@Component({
  selector: 'app-home',
  imports: [Title],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {
  traditionalProperty = 'Hello, World!';
  reactiveProperty = signal('Hello, Reactive World!');

  changeReactive() {
    this.reactiveProperty.set('Hello, Updated Reactive World!');
  }

  changeTraditional() {
    this.traditionalProperty = 'Hello, Updated Traditional World!';
  }

  constructor() {
    console.log('Home component initialized');
  }

  basicEffect = effect((onCleanup) => {
    console.log("effect: Runs after the component's view has been initialized.");

    onCleanup(() => {
      console.log("effect: Cleanup after the component's view has been destroyed.");
    });
  });

  ngOnInit() {
    console.log("ngOnInit: Runs once after Angular has initialized all the component's inputs.");
  }

  ngOnChanges() {
    console.log("ngOnChanges: Runs every time the component's inputs have changed.");
  }

  ngDoCheck() {
    console.log('ngDoCheck: Runs every time this component is checked for changes.');
  }

  ngAfterContentInit() {
    console.log(
      "ngAfterContentInit: Runs once after the component's content has been initialized."
    );
  }

  ngAfterContentChecked() {
    console.log(
      'ngAfterContentChecked: Runs every time this component content has been checked for changes.'
    );
  }

  ngAfterViewInit() {
    console.log("ngAfterViewInit: Runs once after the component's view has been initialized.");
  }

  ngAfterViewChecked() {
    console.log(
      "ngAfterViewChecked: Runs every time the component's view has been checked for changes."
    );
  }

  afterNextRenderEffect = afterNextRender(() => {
    console.log('afterNextRenderEffect: Runs after the next render cycle.');
  });

  afterEveryRenderEffect = afterEveryRender(() => {
    console.log('afterEveryRenderEffect: Runs after every render cycle.');
  });

  ngOnDestroy() {
    console.log('ngOnDestroy: Runs once just before the component is destroyed.');
  }
}
