import {getAllPost} from "@/lib/api";
import PostList from "@/components/PostList";

export default async function Page() {
  const posts = await getAllPost();
  return (
    <>
      <div className="main-heading">
        <h2>Daftar Tulisan NextJS news</h2>
        <p className="subtitle">Lorem ipsum dolor sit amet consectetur adipisicing elit. Saepe soluta iusto unde quisquam quas officiis nulla quis placeat hic dolores? </p>
      </div>

      <PostList posts={posts}></PostList>
    </>
    
  );
}
