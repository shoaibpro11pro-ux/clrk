import {
  Show,
  SignInButton,
  SignUpButton,
  UserButton,
  useUser,
} from '@clerk/react'

function App() {
  const { user } = useUser()

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col items-center justify-center gap-6 px-4">
      <h1 className="text-3xl font-semibold tracking-tight">My App</h1>

      {/* Shown only when nobody is logged in */}
      <Show when="signed-out">
        <div className="flex gap-3">
          <SignInButton mode="modal">
            <button className="rounded-lg bg-indigo-600 px-4 py-2 font-medium hover:bg-indigo-500 transition">
              Log in
            </button>
          </SignInButton>
          <SignUpButton mode="modal">
            <button className="rounded-lg border border-slate-700 px-4 py-2 font-medium hover:bg-slate-800 transition">
              Sign up
            </button>
          </SignUpButton>
        </div>
      </Show>

      {/* Shown only when a user is logged in */}
      <Show when="signed-in">
        <div className="flex flex-col items-center gap-4">
          <p className="text-slate-300">
            Welcome back{user?.firstName ? `, ${user.firstName}` : ''} 👋
          </p>
          {/* UserButton opens a menu with profile + "Sign out" built in */}
          <UserButton afterSignOutUrl="/" />
        </div>
      </Show>
    </div>
  )
}

export default App