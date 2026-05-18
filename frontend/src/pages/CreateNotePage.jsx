import axios from 'axios'
import { ArrowLeftIcon } from 'lucide-react'
import React, { useState } from 'react'
import toast from 'react-hot-toast'
import { Link, useNavigate } from 'react-router'
import api from '../lib/axios'
const CreateNotePage = () => {
  const [title,setTitle]=useState('')
  const [content,setContent]=useState('')
  const [loading,setLoading]=useState(false)
  const navigate=useNavigate()
  const handleSubmit =async(e)=>{
    e.preventDefault();
    console.log(title)
    console.log(content)
    if(!title.trim() || !content.trim()){
      toast.error('all fields are required')
      return;
    }
    setLoading(true)
    try {
      await api.post('/notes/create',{title,content})
      toast.success('successfully created notes')
      navigate('/')
    } catch (error) {
      console.log('unable to create notes',error)
      if(error.response.status == 429){
        toast.error('slow down u clicking more',{
          duration:4000,icon:"👿"
        });
      }
      toast.error('unable to create notes try again later!')
      
    }finally{
      setLoading(false)
    }

  }

  return (
    <div className="min-h-screen bg-base-200">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto">
          <Link to={"/"} className="btn btn-ghost mb-6">
            <ArrowLeftIcon className="size-5" />
            Back to Notes
          </Link>

          <div className="card bg-base-100">
            <div className="card-body">
              <h2 className="card-title text-2xl mb-4">Create New Note</h2>
              <form onSubmit={handleSubmit}>
                <div className="flex flex-col gap-2 mb-4">
                  <label className="label">
                    <span className="label-text">Title</span>
                  </label>
                  <input
                    type="text"
                    placeholder="Note Title"
                    className="input input-bordered rounded-3xl w-full"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                  />
                </div>

                <div className="flex flex-col gap-2 mb-4">
                  <label className="label">
                    <span className="label-text">Content</span>
                  </label>
                  <textarea
                    placeholder="Write your note here..."
                    className="textarea textarea-bordered rounded-3xl h-32 w-full"
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                  />
                </div>

                <div className="card-actions justify-end">
                  <button type="submit" className="btn btn-primary rounded-t-3xl" disabled={loading}>
                    {loading ? "Creating..." : "Create Note"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CreateNotePage
