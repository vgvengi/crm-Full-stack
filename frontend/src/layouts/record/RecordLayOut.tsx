type Props = {
    left:React.ReactNode,
    right:React.ReactNode,
    middle:React.ReactNode,
    rightOpen?:boolean
};


function RecordLayOut({left,right,middle,rightOpen = true}:Props) {
  return (
   <div
      className={`grid h-full grid-cols-1 gap-4 bg-gray-100 p-4 lg:grid-rows-1 ${
        rightOpen
          ? "lg:grid-cols-[300px_minmax(0,1fr)_320px]"
          : "lg:grid-cols-[300px_minmax(0,1fr)]"
      }`}
    >
      <aside className="flex min-h-0 flex-col gap-4 lg:overflow-y-auto">{left}</aside>
      <main  className="min-h-0 lg:overflow-y-auto">{middle}</main>
      {rightOpen && (
        <aside className="flex min-h-0 flex-col gap-4 lg:overflow-y-auto">{right}</aside>
      )}
    </div>
  )
}

export default RecordLayOut