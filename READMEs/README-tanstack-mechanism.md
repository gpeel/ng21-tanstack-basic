### How TanStack Query Cache and Background Refetching Work

The behavior you're observing—where requests still appear in the Network tab but the UI updates instantly—is the core feature of TanStack Query (often called "Stale-While-Revalidate").

Here is a breakdown of why this happens:

#### 1. "Stale-While-Revalidate" Pattern
When you click an already explored link:
- **Instant UI Update**: TanStack Query immediately returns the data it has in its cache from the previous visit. This is why it feels "faster."
- **Background Refetch**: Even though it shows you the cached data, it considers that data "stale" by default (the default `staleTime` is `0`). Therefore, it triggers a new network request in the background to check if there's newer data.
- **Silent Update**: If the background request returns different data, the UI will update automatically. If it's the same, the user sees no change, but the cache is refreshed.

#### 2. Cache vs. Freshness (`staleTime`)
The reason you see a request every time is due to the `staleTime` setting.
- **`staleTime`**: Defines how long data remains "fresh." If `staleTime` is set to `0` (default), every time a component mounts or a query key changes, a refetch is triggered.
- In your `app.config.ts`, you have configured `gcTime` (Garbage Collection time) to 24 hours, but you haven't explicitly set `staleTime`.

#### 3. Garbage Collection (`gcTime`)
In your configuration:
```typescript
queries: {
  gcTime: 1000 * 60 * 60 * 24, // 24 hours
}
```
- `gcTime` determines how long the data stays in the memory cache *after* it's no longer being used (e.g., after you navigate away from a post).
- Because this is set to 24 hours, the data stays in memory, allowing for that "instant" feel when you return to a link.

#### 4. Visual Indicators in your Code
You can actually see this "Background Updating" logic in your `posts.ts` and `post.ts` templates:
```angular-html
@if (postQuery.isFetching()) {
  Background Updating...
}
```
This message appears when the background refetch is happening, confirming that TanStack is working as intended: serving cached data first, then updating in the background.

#### How to stop the network request?
If you want to avoid the network request on already explored links, you should increase the `staleTime`:
```typescript
// Example: data stays "fresh" for 5 minutes
queries: {
  staleTime: 1000 * 60 * 5, 
  gcTime: 1000 * 60 * 60 * 24,
}
```
With a higher `staleTime`, TanStack Query will NOT make a network request if the data is still considered fresh.
