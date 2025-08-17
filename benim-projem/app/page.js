import { sanityClient } from '../lib/sanity'

export default async function Home() {
  // Sanity'den postları çek
  const query = `*[_type == "post"]{_id, title, content}`
  const posts = await sanityClient.fetch(query)

  return (
    <div>
      <h1>Blog Posts</h1>
      {posts.map(post => (
        <div key={post._id}>
          <h2>{post.title}</h2>
          <p>{post.content}</p>
        </div>
      ))}
    </div>
  )
}
