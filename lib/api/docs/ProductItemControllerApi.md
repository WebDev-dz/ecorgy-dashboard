# ProductItemControllerApi

All URIs are relative to *http://localhost:8080*

|Method | HTTP request | Description|
|------------- | ------------- | -------------|
|[**createProductItem**](#createproductitem) | **POST** /api/product-items | |
|[**deleteProductItem**](#deleteproductitem) | **DELETE** /api/product-items/{id} | |
|[**getAllProductItems**](#getallproductitems) | **GET** /api/product-items | |
|[**getProductItemById**](#getproductitembyid) | **GET** /api/product-items/{id} | |
|[**getProductItemsByProduct**](#getproductitemsbyproduct) | **GET** /api/product-items/product/{productId} | |
|[**updateProductItem**](#updateproductitem) | **PUT** /api/product-items/{id} | |

# **createProductItem**
> ProductItem createProductItem(productItem)


### Example

```typescript
import {
    ProductItemControllerApi,
    Configuration,
    ProductItem
} from './api';

const configuration = new Configuration();
const apiInstance = new ProductItemControllerApi(configuration);

let productItem: ProductItem; //

const { status, data } = await apiInstance.createProductItem(
    productItem
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **productItem** | **ProductItem**|  | |


### Return type

**ProductItem**

### Authorization

[bearer-key](../README.md#bearer-key)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: */*


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **deleteProductItem**
> deleteProductItem()


### Example

```typescript
import {
    ProductItemControllerApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new ProductItemControllerApi(configuration);

let id: number; // (default to undefined)

const { status, data } = await apiInstance.deleteProductItem(
    id
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **id** | [**number**] |  | defaults to undefined|


### Return type

void (empty response body)

### Authorization

[bearer-key](../README.md#bearer-key)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: Not defined


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **getAllProductItems**
> Array<ProductItem> getAllProductItems()


### Example

```typescript
import {
    ProductItemControllerApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new ProductItemControllerApi(configuration);

const { status, data } = await apiInstance.getAllProductItems();
```

### Parameters
This endpoint does not have any parameters.


### Return type

**Array<ProductItem>**

### Authorization

[bearer-key](../README.md#bearer-key)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: */*


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **getProductItemById**
> ProductItem getProductItemById()


### Example

```typescript
import {
    ProductItemControllerApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new ProductItemControllerApi(configuration);

let id: number; // (default to undefined)

const { status, data } = await apiInstance.getProductItemById(
    id
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **id** | [**number**] |  | defaults to undefined|


### Return type

**ProductItem**

### Authorization

[bearer-key](../README.md#bearer-key)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: */*


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **getProductItemsByProduct**
> Array<ProductItem> getProductItemsByProduct()


### Example

```typescript
import {
    ProductItemControllerApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new ProductItemControllerApi(configuration);

let productId: number; // (default to undefined)

const { status, data } = await apiInstance.getProductItemsByProduct(
    productId
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **productId** | [**number**] |  | defaults to undefined|


### Return type

**Array<ProductItem>**

### Authorization

[bearer-key](../README.md#bearer-key)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: */*


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **updateProductItem**
> ProductItem updateProductItem(productItem)


### Example

```typescript
import {
    ProductItemControllerApi,
    Configuration,
    ProductItem
} from './api';

const configuration = new Configuration();
const apiInstance = new ProductItemControllerApi(configuration);

let id: number; // (default to undefined)
let productItem: ProductItem; //

const { status, data } = await apiInstance.updateProductItem(
    id,
    productItem
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **productItem** | **ProductItem**|  | |
| **id** | [**number**] |  | defaults to undefined|


### Return type

**ProductItem**

### Authorization

[bearer-key](../README.md#bearer-key)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: */*


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

