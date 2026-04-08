import Link from "next/link";
import Image from "next/image";
import ThemeSwitcher from "./ThemeSwitcher";

function Header() {
  return (
    <header className="header">
        <nav>
            <div className="logo"><Link href="/"><Image src="https://cdn.freelogovectors.net/wp-content/uploads/2023/09/next-js-logo-freelogovectors.net_.png" width={50} height={30} alt="logo-next"></Image></Link></div>
            <div className="nav-links">
                <Link href="/">Home</Link>
                <Link href="/posts">Posts</Link>
                <Link href="/about">About</Link>
            </div>
        <ThemeSwitcher/>
        </nav>
    </header>
  )
}

export default Header