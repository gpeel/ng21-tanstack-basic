import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { PostComponent } from './components/post';
import { PostsComponent } from './components/posts';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-root',
  template: `
    <p>
      As you visit the posts below, you will notice them in a loading state the first time you load
      them. However, after you return to this list and click on any posts you have already visited
      again, you will see them load instantly and background refresh right before your eyes!
      <strong>
        (You may need to throttle your network speed to simulate longer loading sequences)
      </strong>
    </p>
    @if (postId() > -1) {
      <post (setPostId)="postId.set($event)" [postId]="postId()"></post>
    } @else {
      <posts (setPostId)="postId.set($event)" />
    }
  `,
  imports: [PostComponent, PostsComponent],
})
export class App {
  readonly postId = signal(-1);
}
