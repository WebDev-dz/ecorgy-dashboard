# SellerControllerApi

All URIs are relative to *http://localhost:8080*

|Method | HTTP request | Description|
|------------- | ------------- | -------------|
|[**createSeller**](#createseller) | **POST** /api/sellers | |
|[**deleteSeller**](#deleteseller) | **DELETE** /api/sellers/{id} | |
|[**getAllSellers**](#getallsellers) | **GET** /api/sellers | |
|[**getSellerById**](#getsellerbyid) | **GET** /api/sellers/{id} | |
|[**updateSeller**](#updateseller) | **PUT** /api/sellers/{id} | |

# **createSeller**
> Seller createSeller(seller)


### Example

```typescript
import {
    SellerControllerApi,
    Configuration,
    Seller
} from './api';

const configuration = new Configuration();
const apiInstance = new SellerControllerApi(configuration);

let seller: Seller; //

const { status, data } = await apiInstance.createSeller(
    seller
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **seller** | **Seller**|  | |


### Return type

**Seller**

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

# **deleteSeller**
> deleteSeller()


### Example

```typescript
import {
    SellerControllerApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new SellerControllerApi(configuration);

let id: number; // (default to undefined)

const { status, data } = await apiInstance.deleteSeller(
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

# **getAllSellers**
> Array<Seller> getAllSellers()


### Example

```typescript
import {
    SellerControllerApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new SellerControllerApi(configuration);

const { status, data } = await apiInstance.getAllSellers();
```

### Parameters
This endpoint does not have any parameters.


### Return type

**Array<Seller>**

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

# **getSellerById**
> Seller getSellerById()


### Example

```typescript
import {
    SellerControllerApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new SellerControllerApi(configuration);

let id: number; // (default to undefined)

const { status, data } = await apiInstance.getSellerById(
    id
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **id** | [**number**] |  | defaults to undefined|


### Return type

**Seller**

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

# **updateSeller**
> Seller updateSeller(seller)


### Example

```typescript
import {
    SellerControllerApi,
    Configuration,
    Seller
} from './api';

const configuration = new Configuration();
const apiInstance = new SellerControllerApi(configuration);

let id: number; // (default to undefined)
let seller: Seller; //

const { status, data } = await apiInstance.updateSeller(
    id,
    seller
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **seller** | **Seller**|  | |
| **id** | [**number**] |  | defaults to undefined|


### Return type

**Seller**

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

