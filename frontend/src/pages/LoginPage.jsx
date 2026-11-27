export default function LoginPage() {
  return (
    <div className="min-h-screen bg-red-100">
      <div className="flex justify-between px-30">
        <div className="mt-50">
          <h2 className="text-4xl ">Welcome to Login</h2>
        </div>
        <div className="flex flex-col mt-50 justify-around gap-2 bg-gray-50 rounded-2xl border-amber-950 border-2 px-5 pt-10 pb-3 h-70">
          <div className="flex flex-col gap-0.5">
            <label className="text-xs" htmlFor="email">Email</label>
            <input className="w-60! border-2 rounded-md px-2 py-1 border-amber-500" type="text" placeholder="enter email" />
          </div>
          <div className="flex flex-col gap-0.5">
            <label className="text-xs" htmlFor="email">Password</label>
            <input className="w-60! border-2 rounded-md px-2 py-1 border-amber-500" type="text" placeholder="enter password" />
          </div>
          <div className="flex flex-col items-end ">
            <button className="border-2 border-amber-300 px-2.5 py-0.5 rounded-md">Login</button>
          </div>
        </div>
      </div>
    </div>
  );
}