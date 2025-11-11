import { InputGroup, InputLeftElement, Input, InputRightElement, IconButton } from '@chakra-ui/react'
import { CloseIcon, SearchIcon } from '@chakra-ui/icons'

type Props = {
  value: string
  onChange: (v: string) => void
  placeholder?: string
}

export default function SearchBar({ value, onChange, placeholder }: Props) {
  return (
    <InputGroup>
      <InputLeftElement pointerEvents="none">
        <SearchIcon color="gray.400" />
      </InputLeftElement>
      <Input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder || 'Search anime...'}
        variant="filled"
        bg="gray.50"
      />
      {value ? (
        <InputRightElement>
          <IconButton
            aria-label="Clear"
            size="sm"
            variant="ghost"
            onClick={() => onChange('')}
            icon={<CloseIcon boxSize={2.5} />}
          />
        </InputRightElement>
      ) : null}
    </InputGroup>
  )
}