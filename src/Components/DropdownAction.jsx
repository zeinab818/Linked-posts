import React, { useState } from 'react'
import { addToast, Dropdown, DropdownItem, DropdownMenu, DropdownTrigger, Spinner, ToastProvider } from '@heroui/react'
import { deleteCommentApi } from '../Services/createComment'
import { deletePostApi } from '../Services/postServices'
import { extractApiError } from '../Services/api'

export default function DropdownAction({ commentId, callback, postId, onEditClick, canEdit = true }) {
    const [loading, setLoading] = useState(false)
    const [placement] = React.useState("top-center");

    async function deleteComment(targetPostId, targetCommentId) {
        setLoading(true)
        const response = await deleteCommentApi(targetPostId, targetCommentId)
        setLoading(false)

        if (response?.success) {
            addToast({
                title: "Deleted",
                description: response.message || "Comment deleted successfully",
                color: "success",
            })
            if (typeof callback === 'function') await callback()
        } else {
            addToast({
                title: "Error",
                description: extractApiError(response, "Cannot delete comment"),
                color: "danger",
            })
        }
    }

    async function deletePost(targetPostId) {
        setLoading(true)
        const response = await deletePostApi(targetPostId)
        setLoading(false)

        if (response?.success) {
            if (typeof callback === 'function') await callback()
            addToast({
                title: "Deleted",
                description: response.message || "Post deleted successfully",
                color: "success",
            })
        } else {
            addToast({
                title: "Error",
                description: extractApiError(response, "Cannot delete post"),
                color: "danger",
            })
        }
    }

    return loading ? (
        <Spinner />
    ) :
        <>
            <div className="fixed z-[100]">
                <ToastProvider placement={placement} toastOffset={placement.includes("top") ? 60 : 0} />
            </div>
            <Dropdown className='dark:bg-gray-900'>
                <DropdownTrigger >
                    <svg className="w-16 outline-0 cursor-pointer" xmlns="http://www.w3.org/2000/svg" width={27} height={27} viewBox="0 0 24 24" fill="none" stroke="#b0b0b0" strokeWidth={2} strokeLinecap="square" strokeLinejoin="round">
                        <circle cx={12} cy={12} r={1} />
                        <circle cx={19} cy={12} r={1} />
                        <circle cx={5} cy={12} r={1} />
                    </svg>
                </DropdownTrigger>
                <DropdownMenu aria-label="Static Actions" className=" dark:text-white dark:bg-gray-900">
                    {canEdit && (
                        <DropdownItem key="edit" onClick={onEditClick}>
                            {commentId ? 'Edit Comment' : 'Edit Post'}
                        </DropdownItem>
                    )}

                    {commentId ? (
                        <DropdownItem onClick={() => deleteComment(postId, commentId)} key="delete" className="text-danger" color="danger">
                            Delete Comment
                        </DropdownItem>
                    ) : (
                        <DropdownItem onClick={() => deletePost(postId)} key="delete" className="text-danger" color="danger">
                            Delete Post
                        </DropdownItem>
                    )}
                </DropdownMenu>
            </Dropdown>

        </>
}
