import { Service } from '@angular/core';
import { PostData, PostResponse } from '../models/post.model';
import { delay, Observable, of } from 'rxjs';

@Service()
export class Post {
    private posts: PostData[] = Array.from(
        {length: 50},
        // _ is the current element and is undefined
        // index is each position in the array
        (_, index) => {
            const categories = [
                'Angular',
                'Technology',
                'Programming'
            ]
            const id = index+1

            return {
                id,
                title: [
                    'Getting Started with Angular',
                    'Understanding Typescript',
                    'Building Modern Web Applications',
                    'Angular Signals Explained',
                    'Working with REST APIs'
                ][index % 5] + ` - Part ${id}`,
                body: `Learn modern web development with practical examples. This is sample post number ${id}.`,
                category: categories[index % categories.length],
                date: new Date(
                    2026,
                    11,
                    (index % 28) + 1
                ).toLocaleDateString('en-UK', {
                    month: 'short',
                    day: 'numeric',
                    year: 'numeric'
                })
            }
        }
    )

    getPosts(search: string = '', cursor: string | null = null, limit: number=6):Observable<PostResponse> {
        const keyword = search.trim().toLowerCase()
        const filteredPosts = this.posts.filter(post =>
            `${post.title} ${post.body} ${post.category}`.toLowerCase().includes(keyword)
        )

        let startIndex = 0
        if (cursor !== null) {
            const cursorIndex = filteredPosts.findIndex(
                post => post.id === Number(cursor)
            )

            // How to handle invalid cursor
            if (cursorIndex === -1) {
                return of({
                    data: [],
                    nextCursor: null,
                    hasMore: false
                }).pipe(delay(400))
            }
            //Ensures next batch starts immediately after the last post of the previous batch
            startIndex = cursorIndex + 1
        }
        // slice(start, end <not included in result>)
        const data = filteredPosts.slice(
            startIndex,
            startIndex + limit
        )

        const hasMore = startIndex + data.length < filteredPosts.length
        const nextCursor = hasMore && data.length > 0 ? String(data[data.length - 1].id) : null
        const response: PostResponse = {
            data,
            nextCursor,
            hasMore
        }

        return of(response).pipe(delay(400))
    }
    
    /** 50 posts, 6 per page
     * first request - pass no cursor (0) which means service returns posts 1-6 
     * and provides id of last post as next cursor (6)
     * next request passes last cursor to the list (6) then service finds posts 7 - 12
     * and returns 12 as next cursor
     * etc etc until the end
     * Useful, more stable approach for large datasets and frequently-changing records
     */
}
