# Seller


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
**products** | [**Array&lt;Product&gt;**](Product.md) |  | [optional] [default to undefined]
**product_items** | [**Array&lt;ProductItem&gt;**](ProductItem.md) |  | [optional] [default to undefined]
**myProducts** | [**Array&lt;ProductItem&gt;**](ProductItem.md) |  | [optional] [default to undefined]

## Example

```typescript
import { Seller } from './api';

const instance: Seller = {
    id,
    firstName,
    lastName,
    email,
    birthDate,
    password,
    phoneNumber,
    products,
    product_items,
    myProducts,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
