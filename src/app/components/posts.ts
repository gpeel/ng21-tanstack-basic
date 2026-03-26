import { ChangeDetectionStrategy, Component, inject, output } from '@angular/core';
import { injectQuery, QueryClient } from '@tanstack/angular-query-experimental';
import { lastValueFrom } from 'rxjs';
import { PostsService } from '../service/posts.service';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'posts',
  template: `
    <div>
      <h1>Posts</h1>
      @if (postsQuery.isPending()) {
        Loading...
      } @else if (postsQuery.isError()) {
        Error: {{ postsQuery.error().message }}
      } @else if (postsQuery.isSuccess()) {
        <div class="todo-container">
          @for (post of postsQuery.data(); track post.id) {
            <p>
              <!--          We can access the query data here to show bold links for-->
              <!--          ones that are cached-->
              <a
                href="#"
                (click)="setPostId.emit(post.id)"
                [style]="
                  queryClient.getQueryData(['post', post.id])
                    ? {
                        fontWeight: 'bold',
                        color: 'green',
                      }
                    : {}
                "
                >{{ post.title }}</a
              >
            </p>
          }
        </div>
      }
      <div>
        @if (postsQuery.isFetching()) {
          Background Updating...
        }
      </div>
    </div>
  `,
})
export class PostsComponent {
  readonly queryClient = inject(QueryClient);
  readonly setPostId = output<number>();
  readonly #postsService = inject(PostsService);
  readonly postsQuery = injectQuery(() => ({
    queryKey: ['posts'],
    queryFn: () => lastValueFrom(this.#postsService.allPosts$()),
  }));
}
