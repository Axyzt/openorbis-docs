# orbis/Usbd.h

```c
#include <orbis/Usbd.h>
```

## Functions with a prototype (Usbd.h)

### sceUsbdInit

No written description: only the header declaration is known.

- Header: `orbis/Usbd.h` (line 12)
- Link flag: `-lSceUsbd`
- NID: `TOhg7P6kTH4`

```c
int32_t sceUsbdInit();
```

Header comment: Requires libSceUsbd.sprx to be loaded.

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, afa030d, 4250bf6

### sceUsbdExit

No written description: only the header declaration is known.

- Header: `orbis/Usbd.h` (line 13)
- Link flag: `-lSceUsbd`
- NID: `Fq6+0Fm55xU`

```c
int32_t sceUsbdExit();
```

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, afa030d, 4250bf6

### sceUsbdGetDeviceList

No written description: only the header declaration is known.

- Header: `orbis/Usbd.h` (line 15)
- Link flag: `-lSceUsbd`
- NID: `8qB9Ar4P5nc`

```c
int32_t sceUsbdGetDeviceList(libusb_device ***list);
```

**Parameters**

1. `list` (`libusb_device ***`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, afa030d, 4250bf6

### sceUsbdFreeDeviceList

No written description: only the header declaration is known.

- Header: `orbis/Usbd.h` (line 16)
- Link flag: `-lSceUsbd`
- NID: `EQ6SCLMqzkM`

```c
int32_t sceUsbdFreeDeviceList(libusb_device **list);
```

**Parameters**

1. `list` (`libusb_device **`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, afa030d, 4250bf6

### sceUsbdOpen

No written description: only the header declaration is known.

- Header: `orbis/Usbd.h` (line 17)
- Link flag: `-lSceUsbd`
- NID: `VJ6oMq-Di2U`

```c
int32_t sceUsbdOpen(libusb_device *dev, libusb_device_handle **dev_handle);
```

**Parameters**

1. `dev` (`libusb_device *`)
2. `dev_handle` (`libusb_device_handle **`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, afa030d, 4250bf6

### sceUsbdOpenDeviceWithVidPid

No written description: only the header declaration is known.

- Header: `orbis/Usbd.h` (line 18)
- Link flag: `-lSceUsbd`
- NID: `vrQXYRo1Gwk`

```c
libusb_device_handle *sceUsbdOpenDeviceWithVidPid(uint16_t vendor_id, uint16_t product_id);
```

**Parameters**

1. `vendor_id` (`uint16_t`)
2. `product_id` (`uint16_t`)

**Return value**: `libusb_device_handle *`

**Commits that changed the declaration**: afa030d, 4250bf6

### sceUsbdGetBusNumber

No written description: only the header declaration is known.

- Header: `orbis/Usbd.h` (line 20)
- Link flag: `-lSceUsbd`
- NID: `t7WE9mb1TB8`

```c
uint8_t sceUsbdGetBusNumber(libusb_device *dev);
```

**Parameters**

1. `dev` (`libusb_device *`)

**Return value**: `uint8_t`

**Commits that changed the declaration**: afa030d, 4250bf6

### sceUsbdGetDeviceAddress

No written description: only the header declaration is known.

- Header: `orbis/Usbd.h` (line 21)
- Link flag: `-lSceUsbd`
- NID: `GjlCrU4GcIY`

```c
uint8_t sceUsbdGetDeviceAddress(libusb_device *dev);
```

**Parameters**

1. `dev` (`libusb_device *`)

**Return value**: `uint8_t`

**Commits that changed the declaration**: afa030d, 4250bf6

### sceUsbdGetPortNumbers

No written description: only the header declaration is known.

- Header: `orbis/Usbd.h` (line 22)
- Link flag: no stub
- NID: `IaO6cDYxuWU`

```c
int32_t sceUsbdGetPortNumbers(libusb_device *dev, uint8_t *port_numbers, int32_t port_numbers_len);
```

**Parameters**

1. `dev` (`libusb_device *`)
2. `port_numbers` (`uint8_t *`)
3. `port_numbers_len` (`int32_t`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, afa030d

### sceUsbdGetMaxPacketSize

No written description: only the header declaration is known.

- Header: `orbis/Usbd.h` (line 23)
- Link flag: `-lSceUsbd`
- NID: `YJ0cMAlLuxQ`

```c
int32_t sceUsbdGetMaxPacketSize(libusb_device *dev, unsigned char endpoint);
```

**Parameters**

1. `dev` (`libusb_device *`)
2. `endpoint` (`unsigned char`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, afa030d, 4250bf6

### sceUsbdGetMaxIsoPacketSize

No written description: only the header declaration is known.

- Header: `orbis/Usbd.h` (line 24)
- Link flag: `-lSceUsbd`
- NID: `nuIRlpbxauM`

```c
int32_t sceUsbdGetMaxIsoPacketSize(libusb_device *dev, unsigned char endpoint);
```

**Parameters**

1. `dev` (`libusb_device *`)
2. `endpoint` (`unsigned char`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, afa030d, 4250bf6

### sceUsbdGetDeviceSpeed

No written description: only the header declaration is known.

- Header: `orbis/Usbd.h` (line 25)
- Link flag: `-lSceUsbd`
- NID: `e1UWb8cWPJM`

```c
int32_t sceUsbdGetDeviceSpeed(libusb_device *dev);
```

**Parameters**

1. `dev` (`libusb_device *`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, afa030d, 4250bf6

### sceUsbdGetDeviceDescriptor

No written description: only the header declaration is known.

- Header: `orbis/Usbd.h` (line 27)
- Link flag: `-lSceUsbd`
- NID: `bhomgbiQgeo`

```c
int32_t sceUsbdGetDeviceDescriptor(libusb_device *dev, struct libusb_device_descriptor *config);
```

**Parameters**

1. `dev` (`libusb_device *`)
2. `config` (`struct libusb_device_descriptor *`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, afa030d, 4250bf6

### sceUsbdGetActiveConfigDescriptor

No written description: only the header declaration is known.

- Header: `orbis/Usbd.h` (line 28)
- Link flag: `-lSceUsbd`
- NID: `S1o1C6yOt5g`

```c
int32_t sceUsbdGetActiveConfigDescriptor(libusb_device *dev, struct libusb_config_descriptor **config);
```

**Parameters**

1. `dev` (`libusb_device *`)
2. `config` (`struct libusb_config_descriptor **`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, afa030d, 4250bf6

### sceUsbdGetConfigDescriptor

No written description: only the header declaration is known.

- Header: `orbis/Usbd.h` (line 29)
- Link flag: `-lSceUsbd`
- NID: `Dkm5qe8j3XE`

```c
int32_t sceUsbdGetConfigDescriptor(libusb_device *dev, uint8_t config_index, struct libusb_config_descriptor **config);
```

**Parameters**

1. `dev` (`libusb_device *`)
2. `config_index` (`uint8_t`)
3. `config` (`struct libusb_config_descriptor **`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, afa030d, 4250bf6

### sceUsbdGetConfigDescriptorByValue

No written description: only the header declaration is known.

- Header: `orbis/Usbd.h` (line 30)
- Link flag: `-lSceUsbd`
- NID: `GQsAVJuy8gM`

```c
int32_t sceUsbdGetConfigDescriptorByValue(libusb_device *dev, uint8_t bConfigurationValue, struct libusb_config_descriptor **config);
```

**Parameters**

1. `dev` (`libusb_device *`)
2. `bConfigurationValue` (`uint8_t`)
3. `config` (`struct libusb_config_descriptor **`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, afa030d, 4250bf6

### sceUsbdFreeConfigDescriptor

No written description: only the header declaration is known.

- Header: `orbis/Usbd.h` (line 31)
- Link flag: `-lSceUsbd`
- NID: `Hvd3S--n25w`

```c
int32_t sceUsbdFreeConfigDescriptor(struct libusb_config_descriptor *config);
```

**Parameters**

1. `config` (`struct libusb_config_descriptor *`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, afa030d, 4250bf6

### sceUsbdGetDevice

No written description: only the header declaration is known.

- Header: `orbis/Usbd.h` (line 33)
- Link flag: `-lSceUsbd`
- NID: `rsl9KQ-agyA`

```c
libusb_device *sceUsbdGetDevice(libusb_device_handle *dev_handle);
```

**Parameters**

1. `dev_handle` (`libusb_device_handle *`)

**Return value**: `libusb_device *`

**Commits that changed the declaration**: afa030d, 4250bf6

### sceUsbdGetConfiguration

No written description: only the header declaration is known.

- Header: `orbis/Usbd.h` (line 34)
- Link flag: `-lSceUsbd`
- NID: `L7FoTZp3bZs`

```c
int32_t sceUsbdGetConfiguration(libusb_device_handle *dev_handle, int32_t *config);
```

**Parameters**

1. `dev_handle` (`libusb_device_handle *`)
2. `config` (`int32_t *`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, afa030d, 4250bf6

### sceUsbdSetConfiguration

No written description: only the header declaration is known.

- Header: `orbis/Usbd.h` (line 35)
- Link flag: `-lSceUsbd`
- NID: `FhU9oYrbXoA`

```c
int32_t sceUsbdSetConfiguration(libusb_device_handle *dev_handle, int32_t configuration);
```

**Parameters**

1. `dev_handle` (`libusb_device_handle *`)
2. `configuration` (`int32_t`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, afa030d, 4250bf6

### sceUsbdResetDevice

No written description: only the header declaration is known.

- Header: `orbis/Usbd.h` (line 36)
- Link flag: `-lSceUsbd`
- NID: `hvMn0QJXj5g`

```c
int32_t sceUsbdResetDevice(libusb_device_handle *dev_handle);
```

**Parameters**

1. `dev_handle` (`libusb_device_handle *`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, afa030d, 4250bf6

### sceUsbdCheckConnected

No written description: only the header declaration is known.

- Header: `orbis/Usbd.h` (line 37)
- Link flag: `-lSceUsbd`
- NID: `MlW6deWfPp0`

```c
int32_t sceUsbdCheckConnected(libusb_device_handle *dev_handle);
```

**Parameters**

1. `dev_handle` (`libusb_device_handle *`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, afa030d, 4250bf6

### sceUsbdClose

No written description: only the header declaration is known.

- Header: `orbis/Usbd.h` (line 38)
- Link flag: `-lSceUsbd`
- NID: `HarYYlaFGJY`

```c
void sceUsbdClose(libusb_device_handle *dev_handle);
```

**Parameters**

1. `dev_handle` (`libusb_device_handle *`)

**Return value**: `void`

**Commits that changed the declaration**: afa030d, 4250bf6

### sceUsbdGetDescriptor

No written description: only the header declaration is known.

- Header: `orbis/Usbd.h` (line 40)
- Link flag: `-lSceUsbd`
- NID: `-JBoEtvTxvA`

```c
int32_t sceUsbdGetDescriptor(libusb_device_handle *dev_handle, uint8_t desc_type, uint8_t desc_index, unsigned char *data, int32_t length);
```

**Parameters**

1. `dev_handle` (`libusb_device_handle *`)
2. `desc_type` (`uint8_t`)
3. `desc_index` (`uint8_t`)
4. `data` (`unsigned char *`)
5. `length` (`int32_t`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, afa030d, 4250bf6

### sceUsbdGetStringDescriptor

No written description: only the header declaration is known.

- Header: `orbis/Usbd.h` (line 41)
- Link flag: `-lSceUsbd`
- NID: `g2oYm1DitDg`

```c
int32_t sceUsbdGetStringDescriptor(libusb_device_handle *dev_handle, uint8_t desc_index, uint16_t langid, unsigned char *data, int32_t length);
```

**Parameters**

1. `dev_handle` (`libusb_device_handle *`)
2. `desc_index` (`uint8_t`)
3. `langid` (`uint16_t`)
4. `data` (`unsigned char *`)
5. `length` (`int32_t`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, afa030d, 4250bf6

### sceUsbdGetStringDescriptorAscii

No written description: only the header declaration is known.

- Header: `orbis/Usbd.h` (line 42)
- Link flag: `-lSceUsbd`
- NID: `t4gUfGsjk+g`

```c
int32_t sceUsbdGetStringDescriptorAscii(libusb_device_handle *dev_handle, uint8_t desc_index, uint16_t langid, unsigned char *data, int32_t length);
```

**Parameters**

1. `dev_handle` (`libusb_device_handle *`)
2. `desc_index` (`uint8_t`)
3. `langid` (`uint16_t`)
4. `data` (`unsigned char *`)
5. `length` (`int32_t`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, afa030d, 4250bf6

### sceUsbdClaimInterface

No written description: only the header declaration is known.

- Header: `orbis/Usbd.h` (line 44)
- Link flag: `-lSceUsbd`
- NID: `AE+mHBHneyk`

```c
int32_t sceUsbdClaimInterface(libusb_device_handle *dev_handle, int32_t interface_number);
```

**Parameters**

1. `dev_handle` (`libusb_device_handle *`)
2. `interface_number` (`int32_t`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, afa030d, 4250bf6

### sceUsbdReleaseInterface

No written description: only the header declaration is known.

- Header: `orbis/Usbd.h` (line 45)
- Link flag: `-lSceUsbd`
- NID: `REfUTmTchMw`

```c
int32_t sceUsbdReleaseInterface(libusb_device_handle *dev_handle, int32_t interface_number);
```

**Parameters**

1. `dev_handle` (`libusb_device_handle *`)
2. `interface_number` (`int32_t`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, afa030d, 4250bf6

### sceUsbdSetInterfaceAltSetting

No written description: only the header declaration is known.

- Header: `orbis/Usbd.h` (line 46)
- Link flag: `-lSceUsbd`
- NID: `DVCQW9o+ki0`

```c
int32_t sceUsbdSetInterfaceAltSetting(libusb_device_handle *dev_handle, int32_t interface_number, int32_t alternate_setting);
```

**Parameters**

1. `dev_handle` (`libusb_device_handle *`)
2. `interface_number` (`int32_t`)
3. `alternate_setting` (`int32_t`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, afa030d, 4250bf6

### sceUsbdControlTransfer

No written description: only the header declaration is known.

- Header: `orbis/Usbd.h` (line 48)
- Link flag: `-lSceUsbd`
- NID: `RRKFcKQ1Ka4`

```c
int32_t sceUsbdControlTransfer(libusb_device_handle *dev_handle, uint8_t bmRequestType, uint8_t bRequest, uint16_t wValue, uint16_t wIndex, unsigned char *data, uint16_t wLength, uint32_t timeout);
```

**Parameters**

1. `dev_handle` (`libusb_device_handle *`)
2. `bmRequestType` (`uint8_t`)
3. `bRequest` (`uint8_t`)
4. `wValue` (`uint16_t`)
5. `wIndex` (`uint16_t`)
6. `data` (`unsigned char *`)
7. `wLength` (`uint16_t`)
8. `timeout` (`uint32_t`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, afa030d, 4250bf6

### sceUsbdBulkTransfer

No written description: only the header declaration is known.

- Header: `orbis/Usbd.h` (line 49)
- Link flag: `-lSceUsbd`
- NID: `fotb7DzeHYw`

```c
int32_t sceUsbdBulkTransfer(libusb_device_handle *dev_handle, unsigned char endpoint, unsigned char *data, int32_t length, int32_t *transferred, uint32_t timeout);
```

**Parameters**

1. `dev_handle` (`libusb_device_handle *`)
2. `endpoint` (`unsigned char`)
3. `data` (`unsigned char *`)
4. `length` (`int32_t`)
5. `transferred` (`int32_t *`)
6. `timeout` (`uint32_t`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, afa030d, 4250bf6

### sceUsbdInterruptTransfer

No written description: only the header declaration is known.

- Header: `orbis/Usbd.h` (line 50)
- Link flag: `-lSceUsbd`
- NID: `rxi1nCOKWc8`

```c
int32_t sceUsbdInterruptTransfer(libusb_device_handle *dev_handle, unsigned char endpoint, unsigned char *data, int32_t length, int32_t *transferred, uint32_t timeout);
```

**Parameters**

1. `dev_handle` (`libusb_device_handle *`)
2. `endpoint` (`unsigned char`)
3. `data` (`unsigned char *`)
4. `length` (`int32_t`)
5. `transferred` (`int32_t *`)
6. `timeout` (`uint32_t`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, afa030d, 4250bf6

### sceUsbdAllocTransfer

No written description: only the header declaration is known.

- Header: `orbis/Usbd.h` (line 52)
- Link flag: `-lSceUsbd`
- NID: `0ktE1PhzGFU`

```c
struct libusb_transfer *sceUsbdAllocTransfer(int32_t iso_packets);
```

**Parameters**

1. `iso_packets` (`int32_t`)

**Return value**: `struct libusb_transfer *`

**Commits that changed the declaration**: b48ec8d, afa030d, 4250bf6

### sceUsbdFreeTransfer

No written description: only the header declaration is known.

- Header: `orbis/Usbd.h` (line 53)
- Link flag: `-lSceUsbd`
- NID: `-sgi7EeLSO8`

```c
void sceUsbdFreeTransfer(struct libusb_transfer *transfer);
```

**Parameters**

1. `transfer` (`struct libusb_transfer *`)

**Return value**: `void`

**Commits that changed the declaration**: afa030d, 4250bf6

### sceUsbdSubmitTransfer

No written description: only the header declaration is known.

- Header: `orbis/Usbd.h` (line 54)
- Link flag: `-lSceUsbd`
- NID: `L0EHgZZNVas`

```c
int32_t sceUsbdSubmitTransfer(struct libusb_transfer *transfer);
```

**Parameters**

1. `transfer` (`struct libusb_transfer *`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, afa030d, 4250bf6

### sceUsbdCancelTransfer

No written description: only the header declaration is known.

- Header: `orbis/Usbd.h` (line 55)
- Link flag: `-lSceUsbd`
- NID: `-KNh1VFIzlM`

```c
int32_t sceUsbdCancelTransfer(struct libusb_transfer *transfer);
```

**Parameters**

1. `transfer` (`struct libusb_transfer *`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, afa030d, 4250bf6

### sceUsbdControlTransferGetData

No written description: only the header declaration is known.

- Header: `orbis/Usbd.h` (line 57)
- Link flag: `-lSceUsbd`
- NID: `XUWtxI31YEY`

```c
unsigned char *sceUsbdControlTransferGetData(struct libusb_transfer *transfer);
```

**Parameters**

1. `transfer` (`struct libusb_transfer *`)

**Return value**: `unsigned char *`

**Commits that changed the declaration**: afa030d, 4250bf6

### sceUsbdControlTransferGetSetup

No written description: only the header declaration is known.

- Header: `orbis/Usbd.h` (line 58)
- Link flag: `-lSceUsbd`
- NID: `SEdQo8CFmus`

```c
struct libusb_control_setup *sceUsbdControlTransferGetSetup(struct libusb_transfer *transfer);
```

**Parameters**

1. `transfer` (`struct libusb_transfer *`)

**Return value**: `struct libusb_control_setup *`

**Commits that changed the declaration**: afa030d, 4250bf6

### sceUsbdFillControlSetup

No written description: only the header declaration is known.

- Header: `orbis/Usbd.h` (line 59)
- Link flag: `-lSceUsbd`
- NID: `8KrqbaaPkE0`

```c
void sceUsbdFillControlSetup(unsigned char *buffer, uint8_t bmRequestType, uint8_t bRequest, uint16_t wValue, uint16_t wIndex, uint16_t wLength);
```

**Parameters**

1. `buffer` (`unsigned char *`)
2. `bmRequestType` (`uint8_t`)
3. `bRequest` (`uint8_t`)
4. `wValue` (`uint16_t`)
5. `wIndex` (`uint16_t`)
6. `wLength` (`uint16_t`)

**Return value**: `void`

**Commits that changed the declaration**: afa030d, 4250bf6

### sceUsbdFillControlTransfer

No written description: only the header declaration is known.

- Header: `orbis/Usbd.h` (line 60)
- Link flag: `-lSceUsbd`
- NID: `7VGfMerK6m0`

```c
void sceUsbdFillControlTransfer(struct libusb_transfer *transfer, libusb_device_handle *dev_handle, unsigned char *buffer, libusb_transfer_cb_fn callback, void *user_data, uint32_t timeout);
```

**Parameters**

1. `transfer` (`struct libusb_transfer *`)
2. `dev_handle` (`libusb_device_handle *`)
3. `buffer` (`unsigned char *`)
4. `callback` (`libusb_transfer_cb_fn`)
5. `user_data` (`void *`)
6. `timeout` (`uint32_t`)

**Return value**: `void`

**Commits that changed the declaration**: b48ec8d, afa030d, 4250bf6

### sceUsbdFillBulkTransfer

No written description: only the header declaration is known.

- Header: `orbis/Usbd.h` (line 61)
- Link flag: `-lSceUsbd`
- NID: `oHCade-0qQ0`

```c
void sceUsbdFillBulkTransfer(struct libusb_transfer *transfer, libusb_device_handle *dev_handle, unsigned char endpoint, unsigned char *buffer, int32_t length, libusb_transfer_cb_fn callback, void *user_data, uint32_t timeout);
```

**Parameters**

1. `transfer` (`struct libusb_transfer *`)
2. `dev_handle` (`libusb_device_handle *`)
3. `endpoint` (`unsigned char`)
4. `buffer` (`unsigned char *`)
5. `length` (`int32_t`)
6. `callback` (`libusb_transfer_cb_fn`)
7. `user_data` (`void *`)
8. `timeout` (`uint32_t`)

**Return value**: `void`

**Commits that changed the declaration**: b48ec8d, afa030d, 4250bf6

### sceUsbdFillInterruptTransfer

No written description: only the header declaration is known.

- Header: `orbis/Usbd.h` (line 62)
- Link flag: `-lSceUsbd`
- NID: `t3J5pXxhJlI`

```c
void sceUsbdFillInterruptTransfer(struct libusb_transfer *transfer, libusb_device_handle *dev_handle, unsigned char endpoint, unsigned char *buffer, int32_t length, libusb_transfer_cb_fn callback, void *user_data, uint32_t timeout);
```

**Parameters**

1. `transfer` (`struct libusb_transfer *`)
2. `dev_handle` (`libusb_device_handle *`)
3. `endpoint` (`unsigned char`)
4. `buffer` (`unsigned char *`)
5. `length` (`int32_t`)
6. `callback` (`libusb_transfer_cb_fn`)
7. `user_data` (`void *`)
8. `timeout` (`uint32_t`)

**Return value**: `void`

**Commits that changed the declaration**: b48ec8d, afa030d, 4250bf6

### sceUsbdFillIsoTransfer

No written description: only the header declaration is known.

- Header: `orbis/Usbd.h` (line 63)
- Link flag: `-lSceUsbd`
- NID: `xqmkjHCEOSY`

```c
void sceUsbdFillIsoTransfer(struct libusb_transfer *transfer, libusb_device_handle *dev_handle, unsigned char endpoint, unsigned char *buffer, int32_t length, libusb_transfer_cb_fn callback, void *user_data, uint32_t timeout);
```

**Parameters**

1. `transfer` (`struct libusb_transfer *`)
2. `dev_handle` (`libusb_device_handle *`)
3. `endpoint` (`unsigned char`)
4. `buffer` (`unsigned char *`)
5. `length` (`int32_t`)
6. `callback` (`libusb_transfer_cb_fn`)
7. `user_data` (`void *`)
8. `timeout` (`uint32_t`)

**Return value**: `void`

**Commits that changed the declaration**: b48ec8d, afa030d, 4250bf6

### sceUsbdSetIsoPacketLengths

No written description: only the header declaration is known.

- Header: `orbis/Usbd.h` (line 64)
- Link flag: `-lSceUsbd`
- NID: `dJxro8Nzcjk`

```c
void sceUsbdSetIsoPacketLengths(struct libusb_transfer *transfer, uint32_t length);
```

**Parameters**

1. `transfer` (`struct libusb_transfer *`)
2. `length` (`uint32_t`)

**Return value**: `void`

**Commits that changed the declaration**: b48ec8d, afa030d, 4250bf6

### sceUsbdGetIsoPacketBuffer

No written description: only the header declaration is known.

- Header: `orbis/Usbd.h` (line 65)
- Link flag: `-lSceUsbd`
- NID: `vokkJ0aDf54`

```c
unsigned char *sceUsbdGetIsoPacketBuffer(struct libusb_transfer *transfer, uint32_t packet);
```

**Parameters**

1. `transfer` (`struct libusb_transfer *`)
2. `packet` (`uint32_t`)

**Return value**: `unsigned char *`

**Commits that changed the declaration**: b48ec8d, afa030d, 4250bf6

### sceUsbdHandleEventsTimeout

No written description: only the header declaration is known.

- Header: `orbis/Usbd.h` (line 66)
- Link flag: `-lSceUsbd`
- NID: `+wU6CGuZcWk`

```c
int32_t sceUsbdHandleEventsTimeout(int32_t *timeval);
```

**Parameters**

1. `timeval` (`int32_t *`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, afa030d, 4250bf6

## Symbols without a prototype (declared void name(); parameters and return type unknown) (Usbd.h)

```text
sceUsbdAttachKernelDriver  BKMEGvfCPyU  -lSceUsbd
sceUsbdClearHalt  3tPPMo4QRdY  -lSceUsbd
sceUsbdDetachKernelDriver  Y5go+ha6eDs  -lSceUsbd
sceUsbdEventHandlerActive  Vw8Hg1CN028  -lSceUsbd
sceUsbdEventHandlingOk  e7gp1xhu6RI  -lSceUsbd
sceUsbdHandleEvents  EkqGLxWC-S0  -lSceUsbd
sceUsbdHandleEventsLocked  rt-WeUGibfg  -lSceUsbd
sceUsbdKernelDriverActive  RLf56F-WjKQ  -lSceUsbd
sceUsbdLockEvents  u9yKks02-rA  -lSceUsbd
sceUsbdLockEventWaiters  AeGaY8JrAV4  -lSceUsbd
sceUsbdRefDevice  U1t1SoJvV-A  -lSceUsbd
sceUsbdTryLockEvents  TcXVGc-LPbQ  -lSceUsbd
sceUsbdUnlockEvents  RA2D9rFH-Uw  -lSceUsbd
sceUsbdUnlockEventWaiters  1DkGvUQYFKI  -lSceUsbd
sceUsbdUnrefDevice  OULgIo1zAsA  -lSceUsbd
sceUsbdWaitForEvent  ys2e9VRBPrY  -lSceUsbd
```

