import axios from 'axios'
import { ArrowLeftIcon, LoaderIcon, TrashIcon } from 'lucide-react'
import React, { useEffect, useState } from 'react'
import toast from 'react-hot-toast'
import { Link, useNavigate, useParams } from 'react-router'
import api from '../lib/axios'
const DetailNotePage = () => {
  const [notes,setNote]=useState(null)
  const [saving,setSaving]=useState(false)
  const [loading,setLoading]=useState(true)
  const navigate=useNavigate()
  const {id} = useParams();

  useEffect(()=>{
    const fetchnotes = async ()=>{
      try {
      const res= await api.get(`notes/${id}`);
      console.log(res.data)
      setNote(res.data)
    } catch (error) {
      console.log('unable to fetch');
      // if(error.response.status==429){
      //   setIsRateLimited(true)
      // }
      // else{
      //   toast.error('unable to fetch notes')
      // }
    }
      finally{
        setLoading(false)
      }
    };
    fetchnotes();
  },[id]);

 const handleDelete =async()=>{
  if(!window.confirm('Are you sure you want to delete?')) return;
  try {
    await api.delete(`/notes/${id}`);
    toast.success('deleted successfully');
    navigate('/')
  } catch (error) {
    console.log('not deleted',error);
    toast.error('failed to delete note');
  }
  };
  const handleUpdate =async()=>{
    if(!notes.title.trim() || !notes.content.trim()){
      toast.error('fields must not be empty')
      return;
    }
    setSaving(true)
    try {
      await api.put(`notes/${id}`,notes)
      toast.success('successfully updated notes')
      navigate('/')
    } catch (error) {
      console.log('unable to update notes',error)
      // if(error.response.status == 429){
      //   toast.error('slow down u clicking more',{
      //     duration:4000,icon:"👿"
      //   });
      // }
      // toast.error('unable to update notes try again!')
      
    }finally{
      setSaving(false)
    }
  }
  if(loading){
    return(
      <div className='min-h-screen bg-base-200 flex items-center justify-center'>
        <LoaderIcon className='animate-spin size-10'/>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-base-200">
          <div className="container mx-auto px-4 py-8">
            <div className="max-w-2xl mx-auto">
              <div className='flex items-center justify-between mb-6'>
                <Link to={"/"} className="btn btn-ghost">
                <ArrowLeftIcon className="size-5" />
                Back to Notes
              </Link>
              <button className='btn btn-ghost btn-xs text-error' onClick={handleDelete}><TrashIcon className='size-4'/>
              Delete Note
              </button>
              </div>

              <div className="card bg-base-100">
                <div className="card-body">
                  <form onSubmit={handleUpdate}>
                    <div className="flex flex-col gap-2 mb-4">
                      <label className="label">
                        <span className="label-text">Title</span>
                      </label>
                      <input
                        type="text"
                        placeholder="Note Title"
                        className="input input-bordered rounded-3xl w-full"
                        value={notes.title}
                        onChange={(e) => setNote({...notes,title:e.target.value})}
                      />
                    </div>
    
                    <div className="flex flex-col gap-2 mb-4">
                      <label className="label">
                        <span className="label-text">Content</span>
                      </label>
                      <textarea
                        placeholder="Write your note here..."
                        className="textarea textarea-bordered rounded-3xl h-32 w-full"
                        value={notes.content}
                        onChange={(e) => setNote({...notes,content:e.target.value})}
                      />
                    </div>
    
                    <div className="card-actions justify-end">
                      <button type="submit" className="btn btn-primary rounded-t-3xl" disabled={saving} onClick={handleUpdate}>
                        {saving ? "Updating..." : "Save Changes"}
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
  )
}

export default DetailNotePage

