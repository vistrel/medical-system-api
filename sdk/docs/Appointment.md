
# Appointment


## Properties

Name | Type
------------ | -------------
`id` | number
`doctorId` | number
`patientName` | string
`scheduledAt` | Date
`reason` | string
`status` | string

## Example

```typescript
import type { Appointment } from 'medical-system-sdk'

// TODO: Update the object below with actual values
const example = {
  "id": 1,
  "doctorId": 1,
  "patientName": Taylor Smith,
  "scheduledAt": 2027-01-15T10:00+02:00,
  "reason": Routine consultation,
  "status": scheduled,
} satisfies Appointment

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as Appointment
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


