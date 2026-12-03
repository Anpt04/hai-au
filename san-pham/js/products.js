/* =====================================================
   DỮ LIỆU SẢN PHẨM – chỉnh sửa thông tin xe tại đây.
   - Thêm sản phẩm: copy 1 khối trong PRODUCTS, đổi id/cat/name/ảnh/thông số.
   - cat phải trùng slug trong CATEGORIES (dau-keo, tai-thung, ben-tron, mooc).
   - Ảnh đặt trong san-pham/images/ (đường dẫn tính từ san-pham/index.html).
   - Số liệu hiện tại là DỮ LIỆU MẪU, hãy thay bằng thông tin thật.
   ===================================================== */
window.CATEGORIES = [
  {
    "slug": "dau-keo",
    "name": "Đầu kéo",
    "prefix": "Xe đầu kéo",
    "tagline": "Mạnh mẽ – Hiệu quả – Đồng hành lâu dài",
    "banner": "images/banner-dau-keo.svg"
  },
  {
    "slug": "tai-thung",
    "name": "Tải thùng",
    "prefix": "Xe tải thùng",
    "tagline": "Bền bỉ – Tải trọng lớn – Vận hành ổn định",
    "banner": "images/banner-tai-thung.svg"
  },
  {
    "slug": "ben-tron",
    "name": "Ben trộn",
    "prefix": "Xe ben trộn",
    "tagline": "Chắc chắn – Chuyên dụng – Hiệu quả công trình",
    "banner": "images/banner-ben-tron.svg"
  },
  {
    "slug": "mooc",
    "name": "Mooc",
    "prefix": "Sơ mi rơ moóc",
    "tagline": "Chịu tải tốt – Linh hoạt – Tối ưu chi phí vận tải",
    "banner": "images/banner-mooc.svg"
  }
];

window.PRODUCTS = [
  {
    "id": "luxx-450hp",
    "cat": "dau-keo",
    "name": "Xe đầu kéo Chenglong LUXX 450HP",
    "tagline": "Mạnh mẽ – Bền bỉ – Hiệu quả vận hành vượt trội",
    "summary": "Xe đầu kéo Chenglong H7 450HP là lựa chọn phù hợp cho doanh nghiệp vận tải nhờ khả năng vận hành ổn định, tiết kiệm chi phí và độ bền cao trên mọi cung đường.",
    "intro": "Xe đầu kéo Chenglong H7 450HP nổi bật với thiết kế hiện đại, vận hành ổn định và chi phí khai thác tối ưu. Đây là dòng sản phẩm được nhiều doanh nghiệp tin tưởng lựa chọn cho nhu cầu vận tải thực tế.",
    "detail": [
      "Cabin rộng rãi, tầm nhìn tốt, trang bị tiện nghi cho tài xế đường dài.",
      "Hệ thống phanh và an toàn đạt tiêu chuẩn, vận hành êm ái.",
      "Chính sách bảo hành, bảo dưỡng chính hãng tại Hải Âu.",
      "Hỗ trợ trả góp, tư vấn báo giá theo nhu cầu khách hàng."
    ],
    "images": [
      "images/dau-keo/450x/450_bia.jpg",
      "images/dau-keo/450x/450_1.jpg",
      "images/dau-keo/450x/450_2.jpg",
      "images/dau-keo/450x/450_3.jpg",
      "images/dau-keo/450x/450_4.jpg",
      "images/dau-keo/450x/450_5.jpg",
      "images/dau-keo/450x/450_6.jpg",
    ],
    "specs": [
      [
        "Động cơ",
        "Yuchai YCK11450-50"
      ],
      [
        "Hộp số",
        "FAST 12JS160TA"
      ],
      [
        "Công suất cực đại",
        "450HP (331kW)"
      ],
      [
        "Dung tích bình nhiên liệu",
        "1100L"
      ],
      [
        "Mô-men xoắn cực đại",
        "2.100 N·m"
      ],
      [
        "Tải trọng kéo theo",
        "≈ 40.000 kg"
      ]
    ]
  },
  {
    "id": "ecox-h5v-390hp",
    "cat": "dau-keo",
    "name": "Xe đầu kéo Chenglong ECOX H5V 390HP",
    "tagline": "Mạnh mẽ – Bền bỉ – Hiệu quả vận hành vượt trội",
    "summary": "Xe đầu kéo Chenglong ECOX H5V 390HP là lựa chọn phù hợp cho doanh nghiệp vận tải nhờ khả năng vận hành ổn định, tiết kiệm chi phí và độ bền cao trên mọi cung đường.",
    "intro": "Xe đầu kéo Chenglong ECOX H5V 390HP nổi bật với thiết kế hiện đại, vận hành ổn định và chi phí khai thác tối ưu. Đây là dòng sản phẩm được nhiều doanh nghiệp tin tưởng lựa chọn cho nhu cầu vận tải thực tế.",
    "detail": [
      "Cabin rộng rãi, tầm nhìn tốt, trang bị tiện nghi cho tài xế đường dài.",
      "Hệ thống phanh và an toàn đạt tiêu chuẩn, vận hành êm ái.",
      "Chính sách bảo hành, bảo dưỡng chính hãng tại Hải Âu.",
      "Hỗ trợ trả góp, tư vấn báo giá theo nhu cầu khách hàng."
    ],
    "images": [
      "images/dau-keo/390/390_bia.JPG",
      "images/dau-keo/390/390_1.JPG",
      "images/dau-keo/390/390_2.JPG",
      "images/dau-keo/390/390_3.JPG",
      "images/dau-keo/390/390_4.JPG",
      "images/dau-keo/390/390_5.JPG",
    ],
    "specs": [
      [
        "Động cơ",
        "Weichai WP13.550E501"
      ],
      [
        "Hộp số",
        "FAST 12JSD200TA"
      ],
      [
        "Công suất cực đại",
        "450HP (331kW)"
      ],
      [
        "Dung tích bình nhiên liệu",
        "700L"
      ],
      [
        "Mô-men xoắn cực đại",
        "2.200 N·m"
      ],
      [
        "Tải trọng kéo theo",
        "≈ 42.000 kg"
      ]
    ]
  },
  {
    "id": "flex-h5v-310hp",
    "cat": "dau-keo",
    "name": "Xe đầu kéo Chenglong Flex H5V 310HP",
    "tagline": "Mạnh mẽ – Bền bỉ – Hiệu quả vận hành vượt trội",
    "summary": "Xe đầu kéo Chenglong Flex H5V 310HP là lựa chọn phù hợp cho doanh nghiệp vận tải nhờ khả năng vận hành ổn định, tiết kiệm chi phí và độ bền cao trên mọi cung đường.",
    "intro": "Xe đầu kéo Chenglong Flex H5V 310HP nổi bật với thiết kế hiện đại, vận hành ổn định và chi phí khai thác tối ưu. Đây là dòng sản phẩm được nhiều doanh nghiệp tin tưởng lựa chọn cho nhu cầu vận tải thực tế.",
    "detail": [
      "Cabin rộng rãi, tầm nhìn tốt, trang bị tiện nghi cho tài xế đường dài.",
      "Hệ thống phanh và an toàn đạt tiêu chuẩn, vận hành êm ái.",
      "Chính sách bảo hành, bảo dưỡng chính hãng tại Hải Âu.",
      "Hỗ trợ trả góp, tư vấn báo giá theo nhu cầu khách hàng."
    ],
    "images": [
      "images/dau-keo/310/310_bia.JPG",
      "images/dau-keo/310/310_1.JPG",
      "images/dau-keo/310/310_2.JPG",
      "images/dau-keo/310/310_3.JPG",
      "images/dau-keo/310/310_4.JPG",
      "images/dau-keo/310/310_5.JPG"
    ],
    "specs": [
      [
        "Động cơ",
        "Yuchai YC6K1339-50"
      ],
      [
        "Hộp số",
        "FAST 12JS160TA"
      ],
      [
        "Công suất cực đại",
        "390HP (287kW)"
      ],
      [
        "Dung tích bình nhiên liệu",
        "500L"
      ],
      [
        "Mô-men xoắn cực đại",
        "1.850 N·m"
      ],
      [
        "Tải trọng kéo theo",
        "≈ 38.000 kg"
      ]
    ]
  },
  {
    "id": "h7-360hp-10x4",
    "cat": "tai-thung",
    "name": "Xe tải thùng Chenglong H7 360HP 10x4",
    "tagline": "Mạnh mẽ – Bền bỉ – Hiệu quả vận hành vượt trội",
    "summary": "Xe tải thùng Chenglong H7 360HP 10x4 là lựa chọn phù hợp cho doanh nghiệp vận tải nhờ khả năng vận hành ổn định, tiết kiệm chi phí và độ bền cao trên mọi cung đường.",
    "intro": "Xe tải thùng Chenglong H7 360HP 10x4 nổi bật với thiết kế hiện đại, vận hành ổn định và chi phí khai thác tối ưu. Đây là dòng sản phẩm được nhiều doanh nghiệp tin tưởng lựa chọn cho nhu cầu vận tải thực tế.",
    "detail": [
      "Cabin rộng rãi, tầm nhìn tốt, trang bị tiện nghi cho tài xế đường dài.",
      "Hệ thống phanh và an toàn đạt tiêu chuẩn, vận hành êm ái.",
      "Chính sách bảo hành, bảo dưỡng chính hãng tại Hải Âu.",
      "Hỗ trợ trả góp, tư vấn báo giá theo nhu cầu khách hàng."
    ],
    "images": [
      "images/tai-thung/10x4_360/360_1.jpg",
      "images/tai-thung/10x4_360/360_2.jpg",
      "images/tai-thung/10x4_360/360_3.jpg",
      "images/tai-thung/10x4_360/360_4.jpg",
      "images/tai-thung/10x4_360/360_5.jpg",
    ],
    "specs": [
      [
        "Động cơ",
        "Yuchai YC6L360-50"
      ],
      [
        "Hộp số",
        "FAST 9JS150TA"
      ],
      [
        "Công suất cực đại",
        "360HP (265kW)"
      ],
      [
        "Công thức bánh xe",
        "10x4"
      ],
      [
        "Kích thước thùng",
        "9.700 x 2.400 x 2.150 mm"
      ],
      [
        "Tải trọng cho phép",
        "≈ 17.800 kg"
      ]
    ]
  },
  {
    "id": "h5v-310",
    "cat": "tai-thung",
    "name": "Xe tải thùng Chenglong H5V 310 8x4",
    "tagline": "Mạnh mẽ – Bền bỉ – Hiệu quả vận hành vượt trội",
    "summary": "Xe tải thùng Chenglong H5V 310 8x4 là lựa chọn phù hợp cho doanh nghiệp vận tải nhờ khả năng vận hành ổn định, tiết kiệm chi phí và độ bền cao trên mọi cung đường.",
    "intro": "Xe tải thùng Chenglong H5V 310 8x4 nổi bật với thiết kế hiện đại, vận hành ổn định và chi phí khai thác tối ưu. Đây là dòng sản phẩm được nhiều doanh nghiệp tin tưởng lựa chọn cho nhu cầu vận tải thực tế.",
    "detail": [
      "Cabin rộng rãi, tầm nhìn tốt, trang bị tiện nghi cho tài xế đường dài.",
      "Hệ thống phanh và an toàn đạt tiêu chuẩn, vận hành êm ái.",
      "Chính sách bảo hành, bảo dưỡng chính hãng tại Hải Âu.",
      "Hỗ trợ trả góp, tư vấn báo giá theo nhu cầu khách hàng."
    ],
    "images": [
      "images/tai-thung/8x4_310/310_1.jpg",
      "images/tai-thung/8x4_310/310_2.jpg",
      
    ],
    "specs": [
      [
        "Động cơ",
        "Yuchai YC6K1340-50"
      ],
      [
        "Hộp số",
        "FAST 12JS160TA"
      ],
      [
        "Công suất cực đại",
        "340HP (250kW)"
      ],
      [
        "Công thức bánh xe",
        "8x4"
      ],
      [
        "Kích thước thùng",
        "9.400 x 2.350 x 2.150 mm"
      ],
      [
        "Tải trọng cho phép",
        "≈ 17.500 kg"
      ]
    ]
  },
  {
    "id": "h7-360-8x4",
    "cat": "tai-thung",
    "name": "Xe tải thùng Chenglong H7 360 8x4",
    "tagline": "Mạnh mẽ – Bền bỉ – Hiệu quả vận hành vượt trội",
    "summary": "Xe tải thùng Chenglong H7 360 8x4 là lựa chọn phù hợp cho doanh nghiệp vận tải nhờ khả năng vận hành ổn định, tiết kiệm chi phí và độ bền cao trên mọi cung đường.",
    "intro": "Xe tải thùng Chenglong H7 360 8x4 nổi bật với thiết kế hiện đại, vận hành ổn định và chi phí khai thác tối ưu. Đây là dòng sản phẩm được nhiều doanh nghiệp tin tưởng lựa chọn cho nhu cầu vận tải thực tế.",
    "detail": [
      "Cabin rộng rãi, tầm nhìn tốt, trang bị tiện nghi cho tài xế đường dài.",
      "Hệ thống phanh và an toàn đạt tiêu chuẩn, vận hành êm ái.",
      "Chính sách bảo hành, bảo dưỡng chính hãng tại Hải Âu.",
      "Hỗ trợ trả góp, tư vấn báo giá theo nhu cầu khách hàng."
    ],
    "images": [
      "images/tai-thung/8x4_360/360_1.jpg",
      "images/tai-thung/8x4_360/360_2.jpg",
      "images/tai-thung/8x4_360/360_3.jpg",
      "images/tai-thung/8x4_360/360_4.jpg",
      "images/tai-thung/8x4_360/360_5.jpg",
    ],
    "specs": [
      [
        "Động cơ",
        "Weichai WP10.340E32"
      ],
      [
        "Hộp số",
        "FAST 9JS150TA"
      ],
      [
        "Công suất cực đại",
        "340HP (250kW)"
      ],
      [
        "Công thức bánh xe",
        "8x4"
      ],
      [
        "Kích thước thùng",
        "9.600 x 2.350 x 2.400 mm"
      ],
      [
        "Tải trọng cho phép",
        "≈ 17.000 kg"
      ]
    ]
  },
  {
    "id": "h7-6x4-390",
    "cat": "ben-tron",
    "name": "XE BEN CHENGLONG H7 390HP 8x4 CẦU DẦU",
    "tagline": "Mạnh mẽ – Bền bỉ – Hiệu quả vận hành vượt trội",
    "summary": "XE BEN CHENGLONG H7 390HP 8x4 CẦU DẦU là lựa chọn phù hợp cho doanh nghiệp vận tải nhờ khả năng vận hành ổn định, tiết kiệm chi phí và độ bền cao trên mọi cung đường.",
    "intro": "XE BEN CHENGLONG H7 390HP 8x4 CẦU DẦU	nổi bật với thiết kế hiện đại, vận hành ổn định và chi phí khai thác tối ưu. Đây là dòng sản phẩm được nhiều doanh nghiệp tin tưởng lựa chọn cho nhu cầu vận tải thực tế.",
    "detail": [
      "Cabin rộng rãi, tầm nhìn tốt, trang bị tiện nghi cho tài xế đường dài.",
      "Hệ thống phanh và an toàn đạt tiêu chuẩn, vận hành êm ái.",
      "Chính sách bảo hành, bảo dưỡng chính hãng tại Hải Âu.",
      "Hỗ trợ trả góp, tư vấn báo giá theo nhu cầu khách hàng."
    ],
    "images": [
      "images/ben-tron/ben_390/390_1.jpg",
      "images/ben-tron/ben_390/390_2.jpg",
      "images/ben-tron/ben_390/390_3.jpg",
      "images/ben-tron/ben_390/390_4.jpg",
      "images/ben-tron/ben_390/390_5.jpg",

    ],
    "specs": [
      [
        "Động cơ",
        "Yuchai YC6L390-50"
      ],
      [
        "Hộp số",
        "FAST 9JS119TA"
      ],
      [
        "Công suất cực đại",
        "330HP (243kW)"
      ],
      [
        "Công thức bánh xe",
        "6x4"
      ],
      [
        "Dung tích thùng trộn",
        "9 m³"
      ],
      [
        "Tải trọng cho phép",
        "≈ 15.500 kg"
      ]
    ]
  },
  // {
  //   "id": "h7-8x4-12m3",
  //   "cat": "ben-tron",
  //   "name": "Xe ben trộn Chenglong H7 8x4 12m³",
  //   "tagline": "Mạnh mẽ – Bền bỉ – Hiệu quả vận hành vượt trội",
  //   "summary": "Xe ben trộn Chenglong H7 8x4 12m³ là lựa chọn phù hợp cho doanh nghiệp vận tải nhờ khả năng vận hành ổn định, tiết kiệm chi phí và độ bền cao trên mọi cung đường.",
  //   "intro": "Xe ben trộn Chenglong H7 8x4 12m³ nổi bật với thiết kế hiện đại, vận hành ổn định và chi phí khai thác tối ưu. Đây là dòng sản phẩm được nhiều doanh nghiệp tin tưởng lựa chọn cho nhu cầu vận tải thực tế.",
  //   "detail": [
  //     "Cabin rộng rãi, tầm nhìn tốt, trang bị tiện nghi cho tài xế đường dài.",
  //     "Hệ thống phanh và an toàn đạt tiêu chuẩn, vận hành êm ái.",
  //     "Chính sách bảo hành, bảo dưỡng chính hãng tại Hải Âu.",
  //     "Hỗ trợ trả góp, tư vấn báo giá theo nhu cầu khách hàng."
  //   ],
  //   "images": [
  //     "images/ben-tron/h7-8x4-12m3-1.svg",
  //     "images/ben-tron/h7-8x4-12m3-2.svg",
  //     "images/ben-tron/h7-8x4-12m3-3.svg"
  //   ],
  //   "specs": [
  //     [
  //       "Động cơ",
  //       "Weichai WP10.375E32"
  //     ],
  //     [
  //       "Hộp số",
  //       "FAST 12JS160TA"
  //     ],
  //     [
  //       "Công suất cực đại",
  //       "375HP (276kW)"
  //     ],
  //     [
  //       "Công thức bánh xe",
  //       "8x4"
  //     ],
  //     [
  //       "Dung tích thùng trộn",
  //       "12 m³"
  //     ],
  //     [
  //       "Tải trọng cho phép",
  //       "≈ 20.000 kg"
  //     ]
  //   ]
  // },
  {
    "id": "cimc-xuong-45-3truc",
    "cat": "mooc",
    "name": "Sơ mi rơ moóc CIMC xương 3 trục 45ft",
    "tagline": "Mạnh mẽ – Bền bỉ – Hiệu quả vận hành vượt trội",
    "summary": "Sơ mi rơ moóc CIMC xương 3 trục 45ft là lựa chọn phù hợp cho doanh nghiệp vận tải nhờ khả năng vận hành ổn định, tiết kiệm chi phí và độ bền cao trên mọi cung đường.",
    "intro": "Sơ mi rơ moóc CIMC xương 3 trục 45ft nổi bật với thiết kế hiện đại, vận hành ổn định và chi phí khai thác tối ưu. Đây là dòng sản phẩm được nhiều doanh nghiệp tin tưởng lựa chọn cho nhu cầu vận tải thực tế.",
    "detail": [
      "Cabin rộng rãi, tầm nhìn tốt, trang bị tiện nghi cho tài xế đường dài.",
      "Hệ thống phanh và an toàn đạt tiêu chuẩn, vận hành êm ái.",
      "Chính sách bảo hành, bảo dưỡng chính hãng tại Hải Âu.",
      "Hỗ trợ trả góp, tư vấn báo giá theo nhu cầu khách hàng."
    ],
    "images": [
      "images/mooc/cmc_45ft/cmc_1.jpg",
      "images/mooc/cmc_45ft/cmc_2.jpg",
      "images/mooc/cmc_45ft/cmc_3.jpg",
      "images/mooc/cmc_45ft/cmc_4.jpg",
      "images/mooc/cmc_45ft/cmc_5.jpg",
    ],
    "specs": [
      [
        "Loại mooc",
        "Sơ mi rơ moóc xương"
      ],
      [
        "Số trục",
        "3 trục"
      ],
      [
        "Kích thước",
        "12.500 x 2.500 x 1.550 mm"
      ],
      [
        "Tải trọng cho phép",
        "≈ 32.000 kg"
      ],
      [
        "Hệ thống phanh",
        "Khí nén 2 dòng"
      ],
      [
        "Trọng lượng bản thân",
        "≈ 5.500 kg"
      ]
    ]
  },
  // {
  //   "id": "cimc-xuong-container-40ft",
  //   "cat": "mooc",
  //   "name": "Sơ mi rơ moóc CIMC xương container 40ft",
  //   "tagline": "Mạnh mẽ – Bền bỉ – Hiệu quả vận hành vượt trội",
  //   "summary": "Sơ mi rơ moóc CIMC xương container 40ft là lựa chọn phù hợp cho doanh nghiệp vận tải nhờ khả năng vận hành ổn định, tiết kiệm chi phí và độ bền cao trên mọi cung đường.",
  //   "intro": "Sơ mi rơ moóc CIMC xương container 40ft nổi bật với thiết kế hiện đại, vận hành ổn định và chi phí khai thác tối ưu. Đây là dòng sản phẩm được nhiều doanh nghiệp tin tưởng lựa chọn cho nhu cầu vận tải thực tế.",
  //   "detail": [
  //     "Cabin rộng rãi, tầm nhìn tốt, trang bị tiện nghi cho tài xế đường dài.",
  //     "Hệ thống phanh và an toàn đạt tiêu chuẩn, vận hành êm ái.",
  //     "Chính sách bảo hành, bảo dưỡng chính hãng tại Hải Âu.",
  //     "Hỗ trợ trả góp, tư vấn báo giá theo nhu cầu khách hàng."
  //   ],
  //   "images": [
  //     "images/mooc/cimc-xuong-container-40ft-1.svg",
  //     "images/mooc/cimc-xuong-container-40ft-2.svg",
  //     "images/mooc/cimc-xuong-container-40ft-3.svg"
  //   ],
  //   "specs": [
  //     [
  //       "Loại mooc",
  //       "Sơ mi rơ moóc xương"
  //     ],
  //     [
  //       "Số trục",
  //       "3 trục"
  //     ],
  //     [
  //       "Kích thước",
  //       "12.400 x 2.500 x 1.500 mm"
  //     ],
  //     [
  //       "Tải trọng cho phép",
  //       "≈ 34.000 kg"
  //     ],
  //     [
  //       "Hệ thống phanh",
  //       "Khí nén 2 dòng"
  //     ],
  //     [
  //       "Trọng lượng bản thân",
  //       "≈ 4.800 kg"
  //     ]
  //   ]
  // }
];
