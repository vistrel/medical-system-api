
# Doctor


## Properties

Name | Type
------------ | -------------
`id` | number
`fullName` | string
`specialization` | string
`email` | string
`phone` | string

## Example

```typescript
import type { Doctor } from 'medical-system-sdk'

// TODO: Update the object below with actual values
const example = {
  "id": 1,
  "fullName": Alex Morgan,
  "specialization": Cardiology,
  "email": alex.morgan@example.com,
  "phone": +380000000001,
} satisfies Doctor

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as Doctor
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


