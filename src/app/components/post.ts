import { ChangeDetectionStrategy, Component, inject, input, output } from '@angular/core';
import { injectQuery } from '@tanstack/angular-query-experimental';
import { fromEvent, lastValueFrom, takeUntil } from 'rxjs';
import { PostsService } from '../service/posts.service';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'post',
  template: `
    <div>
      <div>
        <a (click)="setPostId.emit(-1)" href="#"> Back </a>
      </div>
      @if (postQuery.isPending()) {
        Loading...
      } @else if (postQuery.isError()) {
        Error: {{ postQuery.error().message }}
      }
      @if (postQuery.data(); as post) {
        <h1>{{ post.title }}</h1>
        <div>
          <p>{{ post.body }}</p>
        </div>
        @if (postQuery.isFetching()) {
          Background Updating...
        }
      }
    </div>
  `,
})
export class PostComponent {
  readonly setPostId = output<number>();
  readonly postId = input(0);
  readonly #postsService = inject(PostsService);
  readonly postQuery = injectQuery(() => ({
    enabled: this.postId() > 0,
    queryKey: ['post', this.postId()],
    queryFn: (context) => {
      // Cancels the request when component is destroyed before the request finishes
      const abort$ = fromEvent(context.signal, 'abort');
      return lastValueFrom(this.#postsService.postById$(this.postId()).pipe(takeUntil(abort$)));
    },
  }));
}
