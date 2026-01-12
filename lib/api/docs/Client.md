# Client


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**id** | **number** |  | [optional] [default to undefined]
**firstName** | **string** |  | [optional] [default to undefined]
**lastName** | **string** |  | [optional] [default to undefined]
**email** | **string** |  | [optional] [default to undefined]
**birthDate** | **string** |  | [optional] [default to undefined]
**password** | **string** |  | [optional] [default to undefined]
**phoneNumber** | **number** |  | [optional] [default to undefined]
**location** | [**Location**](Location.md) |  | [optional] [default to undefined]
**tasks** | [**Array&lt;Task&gt;**](Task.md) |  | [optional] [default to undefined]
**reviews** | [**Array&lt;Review&gt;**](Review.md) |  | [optional] [default to undefined]

## Example

```typescript
import { Client } from './api';

const instance: Client = {
    id,
    firstName,
    lastName,
    email,
    birthDate,
    password,
    phoneNumber,
    location,
    tasks,
    reviews,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
