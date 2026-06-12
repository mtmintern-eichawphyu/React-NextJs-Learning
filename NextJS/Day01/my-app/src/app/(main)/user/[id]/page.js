
// app/user/[id]/page.js
async function getUserData(id) {
  await new Promise((resolve) => setTimeout(resolve, 3000));
    return { id, name:"Erin",email:"erin@example.com"};
}

export default async function Page({ params }) {
  const { id } = await params;
  const user = await getUserData(id); // server-side fetching

  if (user) {
    redirect('/dashboard'); 
  }
  return
}