import type { IconType } from 'react-icons/lib';

type Props ={
    icon:IconType;
    onClick :()=>void
}

function NoteButton({ icon: Icon, onClick }: Props) {
  return (
    <button
      className='border border-transparent hover:border-gray-400 px-2'
      onClick={onClick}
    >
      <Icon />
    </button>
  );
}

export default NoteButton