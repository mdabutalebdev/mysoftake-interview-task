import Navbar from "@/components/Navbar";

export default function FrontendLayout({ children }) {
  return (
 
    <div className="font-roboto">
      <Navbar /> <main className=" ">{children}</main>
    </div>
  );
}
