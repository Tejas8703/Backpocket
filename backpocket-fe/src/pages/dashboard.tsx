import { PlusIcon } from '../icons/Plusicon'
import { ShareIcon } from '../icons/ShareIcon'
import { Card } from '../components/Card'
import { ContentModal } from '../components/ContentModal'
import { useState, useEffect } from 'react'
import { Sidebar } from '../components/Sidebar'
import axios from 'axios'
import { BACKEND_URL } from '../config'
import toast from 'react-hot-toast'

interface Content {
  _id: string;
  title: string;
  link: string;
  type: string;
  description?: string;
  metadata?: {
    driveFileId?: string;
    driveFileType?: string;
    thumbnail?: string;
  };
}

export function Dashboard() {
  const [modalOpen, setModalOpen] = useState(false)
  const [contents, setContents] = useState<Content[]>([]);

  function refresh() {
    axios.get(`${BACKEND_URL}/api/v1/content`, {
      headers: {
        "Authorization": localStorage.getItem("token")
      }
    }).then((res) => {
      setContents(res.data.content);
    }).catch(console.error);
  }

  async function shareLibrary() {
    const loadingToast = toast.loading("Generating share link...");
    try {
      const res = await axios.post(`${BACKEND_URL}/api/v1/share`, { share: true }, {
        headers: { "Authorization": localStorage.getItem("token") }
      });
      const shareUrl = `${window.location.origin}/share/${res.data.hash}`;
      await navigator.clipboard.writeText(shareUrl);
      toast.success("Share link copied to clipboard!", { id: loadingToast });
    } catch (e) {
      console.error(e);
      toast.error("Failed to generate share link", { id: loadingToast });
    }
  }

  async function deleteContent(id: string) {
    try {
      await axios.delete(`${BACKEND_URL}/api/v1/content`, {
        data: { contentId: id },
        headers: { "Authorization": localStorage.getItem("token") }
      });
      refresh();
      toast.success("Content deleted successfully");
    } catch (e) {
      console.error(e);
      toast.error("Failed to delete content");
    }
  }

  useEffect(() => {
    refresh();
  }, []);
  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-200 relative font-outfit overflow-x-hidden">
      <Sidebar />

      {/* Main Content Area */}
      <div className="relative z-10 p-8 ml-72 min-h-screen">
        <ContentModal open={modalOpen} onClose={() => {
          setModalOpen(false);
          refresh();
        }} />

        {/* Header */}
        <div className="flex justify-between items-center mb-10 bg-zinc-900/40 px-8 py-5 rounded-2xl border border-zinc-800/60 shadow-sm">
          <h1 className="text-2xl font-bold text-zinc-100 tracking-tight">Your Library</h1>
          <div className="flex gap-4">
            <button onClick={() => setModalOpen(true)} className="flex items-center gap-2 px-5 py-2.5 bg-orange-600 hover:bg-orange-500 text-zinc-50 rounded-lg font-medium transition duration-200">
              <PlusIcon /> Add Content
            </button>
            <button onClick={shareLibrary} className="flex items-center gap-2 px-5 py-2.5 bg-zinc-800 hover:bg-zinc-700 text-zinc-200 border border-zinc-700 rounded-lg font-medium transition duration-200">
              <ShareIcon /> Share Library
            </button>
          </div>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 xl:grid-cols-3 2xl:grid-cols-4 gap-6">
          {contents.map(c => (
            <Card
            key={c._id}
            title={c.title}
            link={c.link}
            type={c.type}
            description={c.description}
            metadata={c.metadata}
            onDelete={() => deleteContent(c._id)}
          />
          ))}
        </div>
      </div>
    </div>
  );
}

export default Dashboard