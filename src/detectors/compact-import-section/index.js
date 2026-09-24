/**
 * Copyright 2026 Google Inc. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *     http://www.apache.org/licenses/LICENSE-2.0
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */

/*
;; Name: Compact Import Section
;; Proposal: https://github.com/WebAssembly/compact-import-section
;; Features: compact_imports
*/

export default async () =>
	WebAssembly.validate(
		// prettier-ignore
		new Uint8Array([
			// magic number
			0x00, 0x61, 0x73, 0x6d,
			// version
			0x01, 0x00, 0x00, 0x00,
			// type section: (type (func (result i32)))
			0x01, 0x05, 0x01, 0x60, 0x00, 0x01, 0x7f,
			// import section
			0x02, 0x0a,
			// 1 import group
			0x01,
			// module name "x"
			0x01, 0x78,
			// empty item name, so 0x7f means compact encoding 1
			0x00, 0x7f,
			// 1 item
			0x01,
			// item name "b" and extern type (func (type 0))
			0x01, 0x62,
			0x00, 0x00,
		]),
	);
