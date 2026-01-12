# LocationControllerApi

All URIs are relative to *http://localhost:8080*

|Method | HTTP request | Description|
|------------- | ------------- | -------------|
|[**createLocation**](#createlocation) | **POST** /api/locations | |
|[**deleteLocation**](#deletelocation) | **DELETE** /api/locations/{id} | |
|[**getAllLocations**](#getalllocations) | **GET** /api/locations | |
|[**getLocationById**](#getlocationbyid) | **GET** /api/locations/{id} | |
|[**updateLocation**](#updatelocation) | **PUT** /api/locations/{id} | |

# **createLocation**
> Location createLocation(location)


### Example

```typescript
import {
    LocationControllerApi,
    Configuration,
    Location
} from './api';

const configuration = new Configuration();
const apiInstance = new LocationControllerApi(configuration);

let location: Location; //

const { status, data } = await apiInstance.createLocation(
    location
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **location** | **Location**|  | |


### Return type

**Location**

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

# **deleteLocation**
> deleteLocation()


### Example

```typescript
import {
    LocationControllerApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new LocationControllerApi(configuration);

let id: number; // (default to undefined)

const { status, data } = await apiInstance.deleteLocation(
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

# **getAllLocations**
> Array<Location> getAllLocations()


### Example

```typescript
import {
    LocationControllerApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new LocationControllerApi(configuration);

const { status, data } = await apiInstance.getAllLocations();
```

### Parameters
This endpoint does not have any parameters.


### Return type

**Array<Location>**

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

# **getLocationById**
> Location getLocationById()


### Example

```typescript
import {
    LocationControllerApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new LocationControllerApi(configuration);

let id: number; // (default to undefined)

const { status, data } = await apiInstance.getLocationById(
    id
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **id** | [**number**] |  | defaults to undefined|


### Return type

**Location**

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

# **updateLocation**
> Location updateLocation(location)


### Example

```typescript
import {
    LocationControllerApi,
    Configuration,
    Location
} from './api';

const configuration = new Configuration();
const apiInstance = new LocationControllerApi(configuration);

let id: number; // (default to undefined)
let location: Location; //

const { status, data } = await apiInstance.updateLocation(
    id,
    location
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **location** | **Location**|  | |
| **id** | [**number**] |  | defaults to undefined|


### Return type

**Location**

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

