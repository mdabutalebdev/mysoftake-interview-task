 
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));
//loading ta check korar jonno newa hoise
async function getData() {
 
  await delay(3000); 
  return { message: "Data Loaded!" };
}

export default async function AboutPage() {
  const data = await getData();

  return (
    <div className="pt-20"> 
        <h1>About Us</h1>
        <p>{data.message}</p>
    </div>
  );
}