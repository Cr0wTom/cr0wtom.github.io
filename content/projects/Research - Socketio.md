---
title: "Research - [CVE-2020-15779] Path Traversal in Socket.io-file NPM module Functionality (0day)"
date: 2020-06-07T16:56:46+01:00
images:
tags:
  - 0day
  - Research
  - cve
---

{{< image src="/images/Socket.io-file_0day.jpg" alt="Course" position="center" style="border-radius: 8px;" height="12" width="12" >}}

**Title:** Path Traversal in Socket.io-file NPM module

**Date:** 18/05/2020

**CVE-ID:** CVE-2020-15779

**CVSS Score:** 7.5 (v3)

**Author:** Thomas Sermpinis

**Versions:** <= 2.0.31

**Package URL:** https://www.npmjs.com/package/socket.io-file

**Tested on:** node v10.19.0, Socket.io-file v2.0.31, socket.io v2.3.0

All versions of socket.io-file are vulnerable to Path Traversal. The package fails to sanitize user input and uses it to generate the file upload paths. The socket.io-file::createFile message contains a name option that is passed directly to path.join(). It is possible to upload files to arbitrary folders on the server by sending relative paths on the name value, such as ../../test.js. The uploadDir and rename options can be used to define the file upload path.

[Technical Report](https://cr0wsplace.wordpress.com/2020/07/02/socket-io-file-2-0-31-improper-input-validation-in-file-upload-functionality/)

[PoC](https://www.exploit-db.com/exploits/48713)

[Advisory](https://www.npmjs.com/advisories/1519)

[Github Advisory](https://github.com/advisories/GHSA-9h4g-27m8-qjrg)

[CVE-ID (Mitre)](https://cve.mitre.org/cgi-bin/cvename.cgi?name=CVE-2020-15779)

[CVE-ID (NIST)](https://nvd.nist.gov/vuln/detail/CVE-2020-15779)


