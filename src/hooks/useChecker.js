import { useRef, useState } from 'react'
import toast from 'react-hot-toast'
import { processBatch } from '../core/processBatch.js'

const EXAMPLE_INPUT = [
  'L17110MH1973PLC019786',
  'R17110MH1973PLC01978',
  'AAA-1234',
  'AAA-12X4',
].join('\n')

export function useChecker() {
  const [input, setInput] = useState('')
  const [batch, setBatch] = useState(null)
  const [inputError, setInputError] = useState('')

  const inputRef = useRef(null)

  function handleInputChange(event) {
    setInput(event.target.value)
    setInputError('')
    setBatch(null)
  }

  function handleCheck(event) {
    event.preventDefault()

    try {
      const result = processBatch(input)

      if (result.errors.length > 0) {
        const message = result.errors
          .map((error) => error.message)
          .join(' ')

        setInputError(message)
        setBatch(null)

        toast.error(message, { id: 'checker' })
        return
      }

      if (result.summary.total === 0) {
        const message = 'Please enter at least one CIN or LLPIN.'

        setInputError(message)
        setBatch(null)
        inputRef.current?.focus()

        toast.error(message, { id: 'checker' })
        return
      }

      setInputError('')
      setBatch(result)

      const { total, valid, invalid } = result.summary

      if (invalid > 0) {
        toast(`${valid} valid, ${invalid} invalid`, {
          id: 'checker',
          icon: '⚠️',
        })
      } else {
        toast.success(
          `${total} identifier${total === 1 ? '' : 's'} checked successfully.`,
          { id: 'checker' },
        )
      }
    } catch (error) {
      console.error('Batch processing failed:', error)

      const message = 'Unable to process the input. Please try again.'

      setBatch(null)
      setInputError(message)

      toast.error(message, { id: 'checker' })
    }
  }

  function handleClear() {
    setInput('')
    setBatch(null)
    setInputError('')

    inputRef.current?.focus()

    toast('Input and results cleared.', {
      id: 'checker',
    })
  }

  function handleLoadExample() {
    setInput(EXAMPLE_INPUT)
    setBatch(null)
    setInputError('')

    inputRef.current?.focus()

    toast.success('Example loaded. Click Check to see the results.', {
      id: 'checker',
    })
  }

  return {
    input,
    batch,
    inputError,
    inputRef,
    handleInputChange,
    handleCheck,
    handleClear,
    handleLoadExample,
  }
}