import { getActiveNotes, addNote, deleteNote } from './utils/network-data';

// Contoh penggunaan di komponen React
const App = () => {
  const [notes, setNotes] = useState([]);

  useEffect(() => {
    async function fetchNotes() {
      const { data } = await getActiveNotes();
      setNotes(data);
    }
    fetchNotes();
  }, []);

  return (
    //...
  );
};