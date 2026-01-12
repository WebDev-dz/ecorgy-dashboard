# Product


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**id** | **number** |  | [optional] [default to undefined]
**serialNumber** | **string** |  | [optional] [default to undefined]
**name** | **string** |  | [optional] [default to undefined]
**description** | **string** |  | [optional] [default to undefined]
**imageUrl** | **string** |  | [optional] [default to undefined]
**seller** | [**Seller**](Seller.md) |  | [optional] [default to undefined]
**productItems** | [**Array&lt;ProductItem&gt;**](ProductItem.md) |  | [optional] [default to undefined]
**tasks** | [**Array&lt;Task&gt;**](Task.md) |  | [optional] [default to undefined]
**reviews** | [**Array&lt;Review&gt;**](Review.md) |  | [optional] [default to undefined]

## Example

```typescript
import { Product } from './api';

const instance: Product = {
    id,
    serialNumber,
    name,
    description,
    imageUrl,
    seller,
    productItems,
    tasks,
    reviews,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
