import { Component, DestroyRef, inject, signal } from '@angular/core';
import { Subject, of, debounceTime, map, distinctUntilChanged, switchMap, tap, catchError, finalize } from 'rxjs';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { PostData } from '../../models/post.model';
import { Post } from '../../services/post';

// This can go here because this component will be the only one using it, 
// but it's best practice to separate interfaces into their own classes
interface PageRequest {
  search: string;
  cursor: string | null;
}

@Component({
  imports: [],
  selector: 'app-data-explorer',
  styleUrl: './data-explorer.scss',
  templateUrl: './data-explorer.html',
})
export class DataExplorer {
  private postService = inject(Post)
  private destroyRef = inject(DestroyRef)

  posts = signal<PostData[]>([])
  loading = signal(false)
  error = signal('')
  searchTerm = signal('')
  nextCursor = signal<string|null>(null)
  hasMore = signal(false)
  currentPage = signal(1)

  private cursorHistory: (string | null)[] = []
  private currentCursor: string | null = null

  private searchSubject = new Subject<string>()
  private requestSubject = new Subject<PageRequest>()

  // debounceTime(X<ms>) to avoid unnecessary processing of every keystroke, 
  // waiting until the user stops typing for a specific amount of time
  constructor(){
    this.searchSubject.pipe(
      debounceTime(300),
      map(value => value.trim()),
      // Ignores duplicate values (use after trim to treat duplicate keywords with
      // different leading/trailing spaces as the same)
      distinctUntilChanged(),                    
      // Automatic subscription cleanup
      takeUntilDestroyed(this.destroyRef)       
    ).subscribe(search => {
      this.searchTerm.set(search)

      this.cursorHistory = []
      this.currentCursor = null
      this.currentPage.set(1)

      this.loadPage(search, null)
    })

    this.requestSubject.pipe(
      switchMap(request => {
        this.loading.set(true)
        this.error.set('')

        return this.postService.getPosts(request.search, request.cursor, 6).pipe(
          tap(response => {
            this.posts.set(response.data)
            this.nextCursor.set(response.nextCursor)
            this.hasMore.set(response.hasMore)
          }),

          // Placing this here ensures that even if one request fails, our outer 
          // request subject stream remains active and can handle subsequent requests
          catchError(() => {
            this.error.set('Unable to load posts. Please try again.')

            this.posts.set([])
            this.nextCursor.set(null)
            this.hasMore.set(false)

            return of({
                data: [],
                nextCursor: null,
                hasMore: false
            })
          }),

          // Resets the loading step when the request completes, fails, or is unsubscribed
          finalize(() => {
            this.loading.set(false)
          })
        )
      }),

      takeUntilDestroyed(this.destroyRef) 
    ).subscribe()

    // Load initial request when application starts so there isn't a weird blank page for posts
    this.loadPage('', null)
  }

  onSearch(value:string) {
    this.searchSubject.next(value)
  }

  loadPage(search:string, cursor:string | null) {
    this.requestSubject.next({search, cursor})
  }

  nextPage() {
    if (!this.hasMore() || this.loading())
      return

    this.cursorHistory.push(this.currentCursor)
    this.currentCursor = this.nextCursor()
    this.currentPage.update(page => page + 1)

    this.loadPage(this.searchTerm(), this.currentCursor)
  }

  previousPage() {
    if (this.currentPage() === 1 || this.loading())
      return

    const previousCursor = this.cursorHistory.pop() ?? null
    this.currentCursor = previousCursor
    this.currentPage.update(page => page - 1)

    this.loadPage(this.searchTerm(), previousCursor)
  }
}
