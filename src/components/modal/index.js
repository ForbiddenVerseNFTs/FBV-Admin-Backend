import { Button, Modal } from "flowbite-react"
import React, { useEffect, useState } from "react"

const CustomModal = ({ buttonTitle, modalTitle, modalBody, closeModal }) => {
  const [isOpen, setOpen] = useState(false)
  useEffect(() => {
    if (closeModal) {
      setOpen(false)
    }
  }, [closeModal])

  return (
    <>
      <Button color="primary" onClick={() => setOpen(true)}>
        <div className="flex   text-sm underline">{buttonTitle}</div>
      </Button>
      <Modal onClose={() => setOpen(false)} show={isOpen}>
        <Modal.Header className="border-b border-gray-200 !p-6 dark:border-gray-700">
          <strong>{modalTitle}</strong>
        </Modal.Header>
        <Modal.Body>{modalBody}</Modal.Body>
      </Modal>
    </>
  )
}

export default CustomModal
