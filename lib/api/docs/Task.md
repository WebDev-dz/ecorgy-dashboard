# Task


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**id** | **number** |  | [optional] [default to undefined]
**description** | **string** |  | [optional] [default to undefined]
**status** | **string** |  | [optional] [default to undefined]
**createdAt** | **string** |  | [optional] [default to undefined]
**confirmedAt** | **string** |  | [optional] [default to undefined]
**achievedAt** | **string** |  | [optional] [default to undefined]
**product** | [**Product**](Product.md) |  | [optional] [default to undefined]
**worker** | [**Worker**](Worker.md) |  | [optional] [default to undefined]
**client** | [**Client**](Client.md) |  | [optional] [default to undefined]
**location** | [**Location**](Location.md) |  | [optional] [default to undefined]

## Example

```typescript
import { Task } from './api';

const instance: Task = {
    id,
    description,
    status,
    createdAt,
    confirmedAt,
    achievedAt,
    product,
    worker,
    client,
    location,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
