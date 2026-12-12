import React, { useCallback, useContext, useEffect, useRef, useState } from 'react'
import { AuthContext } from '../Context/AuthContext'
import PostHeader from './Card/PostHeader'
import PostBody from './Card/PostBody'
import PostFooter from './Card/PostFooter'
import Comment from './Comment'
import { addToast, Button, Input, ToastProvider } from '@heroui/react'
import { createCommentApi, getPostCommentsApi } from '../Services/createComment'
import { extractApiError } from '../Services/api'
import DropdownAction from './DropdownAction'
import CreatePost from './Card/CreatePost'
 
import userGirl from "../assets/userGirl.png"
export default function PostCard({ post, commentLimit, callback }) {
    const { userData } = useContext(AuthContext)
    const inputRef = useRef(null)
    const postId = post.id || post._id

    const focusInput = () => {
        if (inputRef.current) inputRef.current.focus()
    }

    const [commentContent, setCommentContent] = useState('')
    const [loading, setLoading] = useState(false)
    const [comments, setComments] = useState(
        post.comments || (post.topComment ? [post.topComment] : [])
    )
    const [commentsCount, setCommentsCount] = useState(
        post.commentsCount ?? (post.comments?.length || (post.topComment ? 1 : 0))
    )
    const [placement] = React.useState("top-center");


    const [editingPost, setEditingPost] = useState(false)
    const [editData, setEditData] = useState({ body: post.body, image: post.image, id: postId })

    const getPostComments = useCallback(async () => {
        const response = await getPostCommentsApi(postId)
        if (response?.success) {
            const fetchedComments = response.data?.comments || []
            setComments(fetchedComments)
            setCommentsCount(response.meta?.pagination?.total ?? fetchedComments.length)
            setCommentContent('')
        }
    }, [postId])

    useEffect(() => {
        if (commentLimit && postId) {
            getPostComments()
        } else {
            setComments(post.comments || (post.topComment ? [post.topComment] : []))
            setCommentsCount(
                post.commentsCount ?? (post.comments?.length || (post.topComment ? 1 : 0))
            )
        }
    }, [postId, commentLimit, post, getPostComments])

    async function createComment(e) {
        e.preventDefault()
        setLoading(true)
        const response = await createCommentApi(postId, commentContent)
        setLoading(false)
        if (response?.success) {
            if (commentLimit) {
                await getPostComments()
            } else if (response.data?.comment) {
                setComments([response.data.comment])
                setCommentsCount((prev) => prev + 1)
            }
            addToast({
                title: "Success",
                description: response.message || "comment created successfully",
                color: "success",
            })
            setCommentContent('')
        } else {
            addToast({
                title: "Error",
                description: extractApiError(response, "Cannot create comment"),
                color: "danger",
            })
        }
    }

    function handleEditPost() {
        setEditingPost(true)
        setEditData({ body: post.body, image: post.image, id: postId })
    }

    function cancelEdit() {
        setEditingPost(false)
        addToast({
            title: "Cancelled",
            description: "Edit cancelled",
            color: "warning",
        })
    }

    return <>
        <div className="fixed z-[100]">
            <ToastProvider placement={placement} toastOffset={placement.includes("top") ? 60 : 0} />
        </div>

        <div className="bg-white dark:bg-gray-900 dark:text-gray-100 w-full rounded-md shadow-md h-auto py-3 px-3 my-5">
            <div className="flex justify-between items-center h-16 w-full">
                
              <PostHeader
                    photo={
                        post?.user?.gender === "male"
                            ? post?.user?.photo
                            : userGirl
                    }
                    name={post?.user?.name}
                    date={new Date(post.createdAt).toISOString()}
                />
                            


                {userData?._id === post?.user?._id && (
                    <DropdownAction
                        postId={postId}
                        callback={callback}
                        onEditClick={handleEditPost}
                    />
                )}
            </div>

            {editingPost ? (
                <CreatePost initialData={editData} cancelEdit={cancelEdit} callback={callback} />
            ) : (
                <PostBody body={post.body} image={post.image} />
            )}

            {!editingPost && (
                <>
                    <PostFooter
                        onCommentClick={focusInput}
                        postId={postId}
                        commentNumbers={commentsCount}
                        likesCount={post.likesCount ?? post.likes?.length ?? 0}
                        initialLiked={Boolean(userData?._id && post.likes?.includes(userData._id))}
                    />
                    <form onSubmit={createComment} className="flex gap-2 mb-3">
                        <Input
                            ref={inputRef}
                            value={commentContent}
                            onChange={(e) => setCommentContent(e.target.value)}
                            variant="bordered"
                            placeholder="comment........"
                        />
                        <Button className='dark:bg-gray-700 px-6' isLoading={loading} type="submit" disabled={commentContent.length < 2} color="primary">
                            Add comment
                        </Button>
                    </form>

                    {comments.length > 0 && commentLimit
                        ? comments.map((comment) => (
                            <Comment
                                key={comment._id}
                                comment={comment}
                                postId={postId}
                                postUserId={post?.user?._id}
                                callback={getPostComments}
                            />
                        ))
                        : comments[0] && (
                            <Comment
                                comment={comments[0]}
                                postId={postId}
                                postUserId={post?.user?._id}
                                callback={callback}
                            />
                        )}
                </>
            )}
        </div>
    </>

}
