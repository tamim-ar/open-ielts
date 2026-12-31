export default function Contribute() {
  return (<div><h1 className="text-2xl font-bold">Contribute content</h1>
    <ol className="mt-4 list-decimal space-y-2 pl-5 text-zinc-700">
      <li>Write an original test, passage, cue card or word list (never copy Cambridge/books).</li>
      <li>Add it as JSON in <code>/data</code> and open a GitHub pull request.</li>
      <li>A reviewer checks answers and explanations, then it publishes for everyone.</li>
    </ol>
    <p className="mt-4 text-sm text-zinc-500">Roles: Student · Contributor · Reviewer · Admin. Guest can practice without an account.</p></div>);
}
