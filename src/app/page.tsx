import {getLastPost} from "@/lib/api";
import PostList from "@/components/PostList";

export default async function Home() {
  const posts = await getLastPost();
  return (
    <>
      <div className="main-heading">
        <h1>Selamat Datang di NextJS news</h1>
        <p className="subtitle">Lorem ipsum dolor sit amet consectetur adipisicing elit. Saepe soluta iusto unde quisquam quas officiis nulla quis placeat hic dolores? </p>
      </div>

      <PostList posts={posts}></PostList>
    </>
    
  );
}
