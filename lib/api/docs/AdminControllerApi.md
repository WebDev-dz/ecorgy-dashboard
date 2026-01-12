# AdminControllerApi

All URIs are relative to *http://localhost:8080*

|Method | HTTP request | Description|
|------------- | ------------- | -------------|
|[**createAdmin**](#createadmin) | **POST** /api/admins | |
|[**deleteAdmin**](#deleteadmin) | **DELETE** /api/admins/{id} | |
|[**deleteProduct1**](#deleteproduct1) | **DELETE** /api/admins/{adminId}/products/{productId} | |
|[**getAdminById**](#getadminbyid) | **GET** /api/admins/{id} | |
|[**getAllAdmins**](#getalladmins) | **GET** /api/admins | |
|[**updateAdmin**](#updateadmin) | **PUT** /api/admins/{id} | |

# **createAdmin**
> Admin createAdmin(admin)


### Example

```typescript
import {
    AdminControllerApi,
    Configuration,
    Admin
} from './api';

const configuration = new Configuration();
const apiInstance = new AdminControllerApi(configuration);

let admin: Admin; //

const { status, data } = await apiInstance.createAdmin(
    admin
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **admin** | **Admin**|  | |


### Return type

**Admin**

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

# **deleteAdmin**
> deleteAdmin()


### Example

```typescript
import {
    AdminControllerApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new AdminControllerApi(configuration);

let id: number; // (default to undefined)

const { status, data } = await apiInstance.deleteAdmin(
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

# **deleteProduct1**
> deleteProduct1()


### Example

```typescript
import {
    AdminControllerApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new AdminControllerApi(configuration);

let adminId: number; // (default to undefined)
let productId: number; // (default to undefined)

const { status, data } = await apiInstance.deleteProduct1(
    adminId,
    productId
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **adminId** | [**number**] |  | defaults to undefined|
| **productId** | [**number**] |  | defaults to undefined|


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

# **getAdminById**
> Admin getAdminById()


### Example

```typescript
import {
    AdminControllerApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new AdminControllerApi(configuration);

let id: number; // (default to undefined)

const { status, data } = await apiInstance.getAdminById(
    id
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **id** | [**number**] |  | defaults to undefined|


### Return type

**Admin**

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

# **getAllAdmins**
> Array<Admin> getAllAdmins()


### Example

```typescript
import {
    AdminControllerApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new AdminControllerApi(configuration);

const { status, data } = await apiInstance.getAllAdmins();
```

### Parameters
This endpoint does not have any parameters.


### Return type

**Array<Admin>**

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

# **updateAdmin**
> Admin updateAdmin(admin)


### Example

```typescript
import {
    AdminControllerApi,
    Configuration,
    Admin
} from './api';

const configuration = new Configuration();
const apiInstance = new AdminControllerApi(configuration);

let id: number; // (default to undefined)
let admin: Admin; //

const { status, data } = await apiInstance.updateAdmin(
    id,
    admin
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **admin** | **Admin**|  | |
| **id** | [**number**] |  | defaults to undefined|


### Return type

**Admin**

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

