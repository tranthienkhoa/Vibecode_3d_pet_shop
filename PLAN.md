# PLAN.md - 3D Pet Shop

Project: 3D Pet Shop - Web bán tượng thú cưng in 3D làm từ Meshy AI
Folder: d:/Vibecode\_3d\_pet\_shop
Stack đã chốt, không đổi giữa chừng: Next.js 15.5.29, App Router, TypeScript, Tailwind CSS v4, shadcn/ui, src/ directory, Node v24.14.1
Deploy sau này: Vercel. Database sau này: Supabase. Thanh toán sau này: Stripe Test Mode.

## RULES - Đọc trước mỗi phase, không được phá luật này

1. Luôn đọc hết file PLAN.md này trước khi làm.
2. Chỉ làm đúng 1 phase chưa đánh dấu [x] tiếp theo. Không làm 2 phase cùng lúc, không làm trước phase sau.
3. Làm xong 1 phase thì đổi [ ] thành [x] trong file này, chạy `npm run build`, chỉ pass mới được dừng.
4. Làm xong thì DỪNG LẠI và đợi người dùng nói "làm phase tiếp theo". Không tự chạy phase tiếp theo.
5. Không chat lan man trong lúc chạy. Không tự thêm tính năng ngoài phase đang làm.
6. Không tạo AGENTS.md, local\_worker.py, hay file MCP config trong folder project này.
7. Không xóa code của phase trước. Chỉ sửa file của phase đang làm, trừ khi cần sửa lỗi build.
8. Dùng tiếng Anh cho tên file, tên biến, tên component. Dùng tiếng Anh cho nội dung web.
9. Sau mỗi phase, báo cáo ngắn: file nào đã tạo/sửa, lệnh nào đã chạy, kết quả build pass hay fail.

## Phase 0 - Setup - [x] DONE

Đã xong ngày 2026-12-07.

- Next.js 15.5.29, App Router, TypeScript, Tailwind v4, ESLint, src/
- shadcn/ui đã cài với default config
- src/app/page.tsx hiện "Hello 3D Pet Shop" và "Phase 0 - Setup OK"
- npm run build pass, npm run dev từng trả GET / 200
- Không làm lại Phase 0.

## Phase 1 - Homepage + Catalog - [x] DONE

Model nên dùng: Flash
Mục tiêu: Trang chủ đẹp, có 10 sản phẩm mẫu, bấm xem được.

Làm đúng các file này:

1. Tạo file `src/data/products.ts`
    - Export 1 array tên `products` có đúng 10 sản phẩm, dữ liệu cứng, chưa dùng database.
    - Mỗi sản phẩm có: id, name, price, image, description, size.
    - Danh sách chính xác:
        - golden-retriever, Golden Retriever Figurine, 39, size 10cm, material PLA
        - persian-cat, Persian Cat Figurine, 39, size 10cm, material PLA
        - french-bulldog, French Bulldog Figurine, 45, size 10cm, material PLA
        - corgi, Corgi Figurine, 35, size 10cm, material PLA
        - maine-coon, Maine Coon Cat Figurine, 42, size 10cm, material PLA
        - husky, Husky Figurine, 45, size 10cm, material PLA
        - rabbit, Rabbit Figurine, 29, size 10cm, material PLA
        - panda, Panda Figurine, 35, size 10cm, material PLA
        - shiba-inu, Shiba Inu Figurine, 42, size 10cm, material PLA
        - kitten, Kitten Figurine, 29, size 10cm, material PLA
    - Image: dùng ảnh Unsplash thật về chó/mèo/thú đó, link phải mở được. Nếu 1 link lỗi thì đổi link khác, không để ảnh vỡ.
2. Tạo file `src/components/ProductCard.tsx`
    - Component nhận 1 product qua Props.
    - Hiển thị: ảnh vuông, tên, giá USD, nút View.
    - Dùng shadcn/ui Card và Button nếu có sẵn.
3. Tạo file `src/components/Header.tsx`
    - Logo chữ "3D Pet Shop", link Home, Shop, Custom Order.
    - Icon Cart, chưa cần làm chức năng.
4. Tạo file `src/components/Hero.tsx`
    - Tiêu đề: "Custom 3D Pet Figurines"
    - Mô tả: "Turn your pet photo into a cute 3D printed figurine"
    - Nút "Shop Now" bấm thì cuộn xuống phần sản phẩm.
5. Sửa file `src/app/page.tsx`
    - Hiển thị theo thứ tự: Header, Hero, lưới sản phẩm từ products.ts dùng ProductCard, Footer đơn giản.
    - Responsive: mobile 1 cột, tablet 2 cột, desktop 3 cột.

KHÔNG làm trong Phase 1:

- Không làm trang /products/[id]
- Không làm giỏ hàng, checkout, Stripe, Supabase, database, auth, Three.js
- Nút View chỉ link tới "#" là được.

Kiểm tra pass:

- Chạy `npm run build` phải pass, không lỗi.
- Chạy `npm run dev`, mở http://localhost:3000 phải thấy Header, Hero, và đủ 10 thẻ sản phẩm có ảnh, tên, giá.
- Đổi [ ] thành [x] ở đầu Phase 1, rồi DỪNG.

## Phase 2 - Product Detail + 3D Viewer - [x] DONE

Model nên dùng: Pro
Mục tiêu: Bấm vào 1 sản phẩm thì xem được mẫu 3D xoay 360 độ, chọn size đổi giá.

Làm đúng các file này:

1. Cài thêm: `three`, `@react-three/fiber`, `@react-three/drei`
2. Tạo file `src/components/Viewer3D.tsx`
    - Dùng React Three Fiber để hiển thị 1 file .glb mẫu.
    - Cho phép xoay bằng chuột, zoom bằng lăn chuột.
    - File .glb test dùng link này: https://raw.githubusercontent.com/KhronosGroup/glTF-Sample-Models/main/2.0/Duck/glTF-Binary/Duck.glb
    - Ghi chú rõ trong code: đây là file test, sau này thay bằng file thú cưng thật từ Meshy.
3. Tạo file `src/app/products/[id]/page.tsx`
    - Đọc id từ URL, tìm đúng product trong src/data/products.ts.
    - Nếu không tìm thấy thì hiện "Product not found".
    - Hiển thị: Viewer3D ở bên trái, bên phải có tên, giá, mô tả, chọn Size, chọn Màu, nút Add to Cart (nút này chưa cần chạy, chỉ hiển thị).
    - Size: S 8cm giá gốc, M 10cm giá gốc + 10 USD, L 15cm giá gốc + 20 USD. Đổi size thì giá hiển thị phải đổi theo.
    - Màu: White, Black, Brown, Pink. Đổi màu chỉ đổi chữ đã chọn, chưa cần đổi màu 3D.
4. Sửa file `src/components/ProductCard.tsx`
    - Nút View đổi từ "#" thành link tới `/products/[id]` đúng id của sản phẩm đó.

KHÔNG làm trong Phase 2:

- Không làm giỏ hàng thật, checkout, Stripe, Supabase.
- Không làm trang Custom Order.
- Nút Add to Cart chưa cần lưu gì cả.

Kiểm tra pass:

- `npm run build` pass.
- Mở 1 sản phẩm bất kỳ, xoay được mẫu 3D, đổi size thì giá đổi theo.
- Đổi [ ] thành [x] ở đầu Phase 2, rồi DỪNG.

## Phase 3 - Cart + Checkout Stripe Test - [x] DONE

Model nên dùng: Pro
Mục tiêu: Thêm vào giỏ, tính tổng tiền, checkout test bằng thẻ test của Stripe.

Làm đúng các file này:

1. Cài thêm: `stripe`, `@stripe/stripe-js`
2. Tạo file `src/lib/cart.ts` hoặc `src/context/CartContext.tsx`
    - Lưu giỏ hàng trong localStorage.
    - Có 3 hàm: addToCart, removeFromCart, getTotal.
    - Giỏ hàng lưu: product id, name, price đã chọn theo size, quantity.
3. Tạo file `src/app/cart/page.tsx`
    - List các món trong giỏ, cho phép tăng/giảm số lượng, xóa món.
    - Hiện tổng tiền. Nếu giỏ trống thì hiện "Your cart is empty".
4. Tạo file `src/app/api/checkout/route.ts`
    - API Route của Next.js, chỉ chạy ở Test Mode.
    - Nhận danh sách giỏ hàng, tạo Stripe Checkout Session test.
    - Dùng biến môi trường STRIPE\_SECRET\_KEY, nếu chưa có key thì dùng key test giả và báo rõ trong code là cần thay key thật sau.
5. Tạo file `src/app/checkout/page.tsx`
    - Nút "Checkout" gọi tới /api/checkout.
    - Hiện hướng dẫn test: dùng thẻ 4242 4242 4242 4242, ngày bất kỳ trong tương lai, CVC bất kỳ.
6. Sửa file `src/components/Header.tsx`
    - Icon Cart hiện số lượng món trong giỏ, bấm vào thì tới /cart.
7. Sửa file `src/app/products/[id]/page.tsx`
    - Nút Add to Cart bây giờ phải thêm thật vào giỏ và chuyển tới /cart.

KHÔNG làm trong Phase 3:

- Không thu tiền thật, chỉ Test Mode.
- Không làm Supabase, database, admin, Custom Order.
- Không lưu đơn hàng vào database.

Kiểm tra pass:

- `npm run build` pass.
- Thêm 2 sản phẩm khác size vào giỏ, tổng tiền đúng, checkout test bằng thẻ 4242 thành công.
- Đổi [ ] thành [x] ở đầu Phase 3, rồi DỪNG.

## Phase 4 - Custom Order Form - [x] DONE

Model nên dùng: Flash
Mục tiêu: Khách upload ảnh thú cưng, điền tên, gửi yêu cầu đặt làm riêng.

Làm đúng các file này:

1. Tạo file `src/app/custom/page.tsx`
    - Form có: upload 1 ảnh (chỉ nhận jpg, png, tối đa 5MB), ô nhập tên thú cưng, ô chọn loại thú (Dog, Cat, Rabbit, Other), ô chọn Size S/M/L, ô ghi chú.
    - Khi upload thì hiện preview ảnh ngay trên form.
    - Khi bấm Submit mà chưa upload ảnh hoặc chưa nhập tên thì hiện lỗi đỏ, không cho gửi.
    - Khi gửi thành công thì hiện "Thank you! We received your custom order request." và xóa form.
    - Chưa cần lưu lên server, chỉ lưu yêu cầu vào localStorage với key `custom_orders` để test.
2. Sửa file `src/components/Header.tsx`
    - Link Custom Order phải tới đúng /custom.

KHÔNG làm trong Phase 4:

- Không tự động gọi Meshy API. Bạn sẽ tạo mẫu bằng tay trên web Meshy trước.
- Không làm Supabase, Stripe, admin.

Kiểm tra pass:

- `npm run build` pass.
- Upload ảnh, điền tên, submit thì thấy thông báo thành công. Thử submit khi thiếu ảnh thì thấy lỗi.
- Đổi [ ] thành [x] ở đầu Phase 4, rồi DỪNG.

## Phase 5 - Supabase Database + Admin - [x] DONE

Model nên dùng: Pro
Mục tiêu: Sản phẩm và đơn hàng lưu thật trong Supabase, có trang admin xem đơn.

Làm đúng các việc này:

1. Cài thêm: `@supabase/supabase-js`
2. Tạo file `src/lib/supabase.ts`
    - Đọc 2 biến môi trường: NEXT\_PUBLIC\_SUPABASE\_URL và NEXT\_PUBLIC\_SUPABASE\_ANON\_KEY.
    - Nếu chưa có key thật thì để placeholder và ghi chú rõ trong file là cần tạo project Supabase free và điền key.
3. Tạo 2 bảng trong Supabase (ghi rõ SQL cần chạy trong file `supabase-setup.sql` ở root):
    - Bảng `products`: id text, name text, price integer, image text, description text, size text
    - Bảng `custom_orders`: id uuid, pet\_name text, pet\_type text, size text, note text, image\_url text, status text, created\_at timestamp
4. Sửa file `src/app/page.tsx`
    - Đọc sản phẩm từ bảng `products` trong Supabase thay vì từ src/data/products.ts.
    - Nếu Supabase chưa có key thì fallback về dữ liệu trong src/data/products.ts để web không vỡ.
5. Tạo file `src/app/admin/page.tsx`
    - Trang đơn giản, chưa cần đăng nhập phức tạp, chỉ cần 1 mật khẩu đơn giản lưu trong biến môi trường ADMIN\_PASSWORD, mặc định là `admin123` để test.
    - List các custom\_orders từ Supabase, mỗi đơn có pet\_name, pet\_type, size, status.
    - Cho phép đổi status: New -> Printing -> Shipped.
6. Sửa file `src/app/custom/page.tsx`
    - Khi submit thì lưu thật vào bảng `custom_orders` trong Supabase thay vì localStorage.

KHÔNG làm trong Phase 5:

- Không làm đăng nhập phức tạp, không làm Stripe thật.
- Không đổi giao diện Phase 1-4.

Kiểm tra pass:

- `npm run build` pass.
- Đổi giá 1 sản phẩm trong Supabase thì web tự đổi theo sau khi refresh.
- Gửi 1 đơn custom thì vào /admin thấy đơn đó.
- Đổi [ ] thành [x] ở đầu Phase 5, rồi DỪNG.

## Phase 6 - Deploy + Launch - [x] DONE (chuẩn bị xong, chưa deploy thật — chờ Phase 7 làm đẹp rồi mới deploy)

Model nên dùng: Flash
Mục tiêu: Web lên mạng thật, mở bằng điện thoại không vỡ layout.

Làm đúng các việc này:

1. Deploy lên Vercel bằng cách import project từ GitHub hoặc từ folder local, theo hướng dẫn của Vercel.
2. Thêm biến môi trường trên Vercel giống như ở local: STRIPE\_SECRET\_KEY test, NEXT\_PUBLIC\_SUPABASE\_URL, NEXT\_PUBLIC\_SUPABASE\_ANON\_KEY nếu đã có.
3. Sửa lỗi build nếu Vercel báo lỗi, không được bỏ qua lỗi.
4. Kiểm tra trên điện thoại: mở link Vercel, kiểm tra Header, Hero, 10 sản phẩm, trang chi tiết, giỏ hàng, trang custom đều hiển thị đúng, không vỡ layout, chữ không bị tràn.
5. Tạo file `README.md` ở root, ghi ngắn: tên project, cách chạy local `npm run dev`, link Vercel, các phase đã xong.

KHÔNG làm trong Phase 6:

- Không thêm tính năng mới, chỉ sửa lỗi deploy và lỗi hiển thị.
- Không chuyển Stripe sang Live Mode khi chưa có lệnh của người dùng.

Kiểm tra pass:

- `npm run build` pass ở local và trên Vercel đều pass.
- Gửi link Vercel cho 3 người khác mở được, đặt hàng test được.
- Đổi [ ] thành [x] ở đầu Phase 6, rồi DỪNG. Project xong.

## Phase 7 - Design Polish with Stitch - [x] DONE (xác nhận qua ảnh trang chủ 2026-12-08)

Deploy tạm dừng vì web hiện tại xấu, chưa chuyên nghiệp. Làm đẹp trước rồi mới deploy.
Model nên dùng: Pro cho Antigravity, Stitch free cho thiết kế.

Design system chốt:
- Màu nền: warm cream #FFF8F0, trắng #FFFFFF, chữ dark brown #2B2118
- Màu chính: burnt orange #FF6B35 cho nút Shop Now, Add to Cart, Checkout
- Màu phụ: sage green #7A9B76 cho badge, success
- Font: Plus Jakarta Sans cho tiêu đề, Inter cho nội dung, bo góc 16px cho card, 12px cho nút, shadow nhẹ
- Phong cách: premium pet boutique giống Chewy / Etsy, ảnh lớn, khoảng trắng nhiều, không dùng font serif mặc định nữa

Làm đúng các việc này:
1. Vào stitch.withgoogle.com, đăng nhập Google, tạo design mới cho 3D Pet Shop với prompt trong file DESIGN-PROMPT.md (Muse đã chuẩn bị riêng).
2. Chọn 1 mẫu đẹp nhất trong Stitch, export code và screenshot các màn hình: Homepage, Product Detail, Cart, Checkout, Custom Order. Lưu ý: file Stitch export ra thực chất là HTML (có `<script>`, `</body></html>`), lưu thành `stitch-design.html` trong folder project, không phải `DESIGN.md`.
3. Đưa stitch-design.html + screenshot cho Antigravity, chỉ đổi giao diện, KHÔNG đổi logic:
   - Giữ nguyên src/data/products.ts, giỏ hàng localStorage, Supabase, Stripe Test, /admin, Viewer3D
   - Chỉ sửa: src/app/globals.css, src/components/Header.tsx, Hero.tsx, ProductCard.tsx, Viewer3D.tsx wrapper, src/app/page.tsx, src/app/products/[id]/page.tsx, src/app/cart/page.tsx, src/app/checkout/page.tsx, src/app/custom/page.tsx, src/app/admin/page.tsx, src/app/admin/products/page.tsx (nếu trang này đã có từ Phase 8; nếu chưa có thì Phase 8 phải dùng đúng design system này cho trang mới)
   - Đổi font, màu, bo góc, shadow, khoảng cách, nút, badge, footer
4. Kiểm tra mobile: header không tràn chữ, grid 1 cột, nút bấm được bằng ngón tay.

KHÔNG làm trong Phase 7:
- Không thêm tính năng mới, không đổi giá, không đổi database, không chuyển Stripe sang Live.

Kiểm tra pass:
- `npm run build` pass.
- Mở localhost trên điện thoại, trang chủ nhìn giống shop thật, ảnh lớn, nút rõ, không còn giống web mẫu mặc định.
- Đổi [ ] thành [x] ở đầu Phase 7, rồi mới làm Phase 6 Deploy thật.

## Phase 8 - Admin Quản Lý Sản Phẩm (CRUD) - [x] LÀM TRƯỚC KHI DEPLOY THẬT

Vấn đề: Database Supabase đã có bảng products từ Phase 5, nhưng trang /admin hiện chỉ xem được custom_orders, chưa có chỗ thêm/sửa/xóa sản phẩm. Hiện tại muốn thêm sản phẩm phải sửa file src/data/products.ts hoặc chạy SQL bằng tay, rất cực.
Mục tiêu: Thêm/sửa/xóa sản phẩm bằng form trong trình duyệt, không cần sửa code, không cần chạy SQL. Lưu vào Supabase, trang chủ tự cập nhật sau khi refresh.

Model nên dùng: Pro

Làm đúng các việc này:
1. Tạo trang quản lý sản phẩm trong /admin, ví dụ thêm tab Products hoặc trang /admin/products:
   - List tất cả sản phẩm từ bảng products trong Supabase, mỗi dòng có ảnh nhỏ, tên, giá, size, nút Edit và Delete.
   - Nút Add New Product mở form mới.
   - Form có: Name, Price (USD), Image URL (paste link ảnh Unsplash, chưa cần upload ảnh lên server), Description, Size.
   - Bấm Save thì lưu vào Supabase, bấm Delete thì hỏi xác nhận rồi mới xóa.
   - Sau khi Save/Delete thì list tự cập nhật, không cần chạy lại npm run dev.
2. Sửa file src/app/page.tsx:
   - Ưu tiên đọc sản phẩm từ Supabase, chỉ fallback về src/data/products.ts khi Supabase lỗi hoặc trống.
   - Seed 10 sản phẩm mẫu từ src/data/products.ts vào Supabase nếu bảng products đang trống, để không bị mất sản phẩm cũ.
3. Thêm tính năng nhập hàng loạt (bulk) đơn giản:
   - Trong trang /admin/products thêm 1 ô textarea cho phép paste nhiều sản phẩm theo dạng: Tên | Giá | Ảnh | Mô tả, mỗi dòng 1 sản phẩm, bấm Import thì thêm hàng loạt vào Supabase.
   - Không cần làm upload file CSV phức tạp ở phase này.

KHÔNG làm trong Phase 8:
- Không làm upload ảnh lên Supabase Storage, chỉ paste link ảnh.
- Không đổi giỏ hàng, checkout, Stripe, custom order, Viewer3D.
- Không đổi giao diện Phase 7; trang /admin/products mới phải dùng đúng design system Phase 7 (nền cream #FFF8F0, nút cam #FF6B35, font Plus Jakarta Sans/Inter, bo góc 16px) để khỏi phải làm đẹp lại sau.

Kiểm tra pass:
- `npm run build` pass.
- Vào /admin, thêm 1 sản phẩm mới bằng form, refresh trang chủ thấy sản phẩm đó hiện lên.
- Sửa giá 1 sản phẩm trong /admin, refresh trang chủ thấy giá đổi theo.
- Xóa 1 sản phẩm trong /admin, refresh trang chủ thấy mất sản phẩm đó.
- Đổi [ ] thành [x] ở đầu Phase 8, rồi mới làm Phase 6 Deploy thật.

## Phase 9 - Upload Ảnh Sản Phẩm Lên Supabase Storage - [x] LÀM TRƯỚC KHI DEPLOY THẬT

Vấn đề: Phase 8 chỉ cho paste link ảnh (Image URL), không cho upload file ảnh từ máy. Gửi link thì chưa đủ, vì link Unsplash có thể chết, và ảnh thật chụp từ máy in 3D không có link sẵn.
Mục tiêu: Trong form Add/Edit Product ở /admin/products, chọn file ảnh từ máy, upload lên Supabase Storage, tự lấy link công khai lưu vào bảng products.

Model nên dùng: Pro

Làm đúng các việc này:
1. Tạo bucket trong Supabase Storage tên `product-images`, để Public (ai cũng xem được ảnh).
   - Cách làm bằng tay: Supabase Dashboard > Storage > New bucket > Name: product-images > tick Public bucket > Create.
   - Hoặc chạy SQL: INSERT INTO storage.buckets (id, name, public) VALUES ('product-images', 'product-images', true) ON CONFLICT (id) DO NOTHING;
   - Thêm Storage policy cho phép đọc công khai và cho phép anon upload trong giai đoạn test (ghi rõ trong supabase-setup.sql, sẽ siết lại trước khi launch thật).
2. Sửa file `src/components/AdminProductsManager.tsx`:
   - Thay ô Image URL chỉ nhập chữ bằng 2 cách: 1 ô chọn file Upload Image (input type=file, chỉ nhận jpg, png, webp, tối đa 5MB) + 1 ô Image URL để paste link nếu muốn.
   - Khi chọn file thì hiện preview ảnh ngay trong form, hiện tên file và dung lượng.
   - Khi bấm Save thì upload file lên bucket product-images trước, lấy public URL trả về, rồi mới lưu product với image = URL đó vào Supabase.
   - Nếu không chọn file mới mà chỉ sửa tên/giá thì giữ nguyên ảnh cũ, không upload lại.
   - Khi upload lỗi thì hiện lỗi đỏ, không cho Save với ảnh trống.
3. Sửa file `src/lib/supabase.ts` nếu cần: thêm hàm uploadProductImage(file) dùng supabase.storage.from('product-images').upload() và getPublicUrl().

KHÔNG làm trong Phase 9:
- Không đổi giỏ hàng, checkout, Stripe, custom order, Viewer3D.
- Không đổi giao diện Phase 7, chỉ thêm nút upload vào form đã có.
- Không làm crop ảnh, resize ảnh phức tạp.

Kiểm tra pass:
- `npm run build` pass.
- Vào /admin/products, Add New Product, chọn 1 file ảnh jpg/png từ máy, thấy preview, bấm Save, refresh trang chủ thấy sản phẩm mới hiện ảnh đó.
- Mở Supabase > Storage > product-images thấy file ảnh vừa upload nằm trong đó.
- Sửa 1 sản phẩm cũ bằng cách upload ảnh mới, Save, refresh trang chủ thấy ảnh đổi theo.
- Đổi [ ] thành [x] ở đầu Phase 9, rồi mới làm Phase 6 Deploy thật.

## Phase 10 - Sửa 3D Viewer Đồng Bộ Ảnh + Màu - [x] LÀM TRƯỚC KHI DEPLOY THẬT

Vấn đề phát hiện sáng 2026-12-08 ở trang chi tiết Golden Retriever Figurine: Viewer 3D vẫn hiện con vịt vàng Duck.glb test cho mọi sản phẩm, không phải chó Golden, và nút đổi màu White/Black/Brown/Pink chỉ đổi chữ đã chọn, không đổi màu thật của mẫu 3D. Hình chưa đồng bộ.
Mục tiêu: Mỗi sản phẩm hiện đúng mẫu 3D của nó, đổi màu thì mẫu 3D đổi màu theo ngay.

Model nên dùng: Pro

Làm đúng các việc này:
1. Thêm trường model_url vào bảng products trong Supabase và vào form /admin/products (ô Model .glb URL, không bắt buộc).
   - Nếu sản phẩm có model_url thì Viewer3D load đúng file .glb đó.
   - Nếu sản phẩm chưa có model_url thì Viewer3D KHÔNG hiện con vịt test nữa, mà hiện ảnh sản phẩm (image) với ghi chú "3D preview coming soon" để không gây nhầm lẫn.
   - Cập nhật supabase-setup.sql thêm cột model_url text cho bảng products.
2. Sửa file src/components/Viewer3D.tsx:
   - Nhận thêm 2 props: modelUrl và color.
   - Khi color đổi (White #FFFFFF, Black #1A1A1A, Brown #8B4513, Pink #FFC0CB) thì đổi màu material của toàn bộ mesh trong model ngay, không cần load lại trang.
   - Giữ "use client" và dynamic import ssr: false, giữ xoay bằng chuột và zoom bằng lăn chuột.
3. Sửa file src/app/products/[id]/page.tsx:
   - Truyền đúng modelUrl và color đang chọn từ state xuống Viewer3D.
   - Đổi màu thì giá và nút Add to Cart vẫn giữ đúng giá theo size đã chọn.

KHÔNG làm trong Phase 10:
- Không tạo mẫu .glb chó/mèo thật bằng Meshy ở phase này, chỉ làm khung để gắn model_url vào là chạy.
- Không đổi giỏ hàng, checkout, Stripe, Supabase, admin, design Phase 7.

Kiểm tra pass:
- `npm run build` pass.
- Mở /products/golden-retriever, không còn thấy con vịt vàng nếu chưa có model thật, mà thấy ảnh Golden Retriever.
- Bấm đổi màu Brown rồi Pink, mẫu 3D (hoặc ảnh preview) đổi màu theo ngay.
- Đổi [ ] thành [x] ở đầu Phase 10, rồi mới làm Phase 6 Deploy thật.

## Phase 11 - Đưa Code Lên GitHub Version 1 - [x] LÀM NGAY ĐỂ LƯU BẢN SAO

Mục tiêu: Lưu toàn bộ code hiện tại lên GitHub làm bản v1, để không mất code, và để sau này Vercel deploy từ GitHub. Không phải deploy lên mạng thật ở phase này.

Làm đúng các việc này:
1. Tạo repo mới trên github.com tên 3d-pet-shop, để Private trước.
2. Trong project, kiểm tra file .gitignore đã có .env.local và node_modules, tuyệt đối không push key Supabase Secret, Stripe Secret, ADMIN_PASSWORD lên GitHub.
3. Chạy lệnh: git init, git add ., git commit -m "v1: Phase 0-9 - homepage, catalog, 3D viewer, cart, checkout, custom order, Supabase admin, product CRUD, image upload", git branch -M main, git remote add origin https://github.com/<username>/3d-pet-shop.git, git push -u origin main.
4. Tạo tag v1.0: git tag v1.0, git push origin v1.0.
5. Sau mỗi phase sửa tiếp theo thì commit và push thêm, đặt tag v1.1, v1.2.

Kiểm tra pass:
- Mở github.com/<username>/3d-pet-shop thấy đủ file src, package.json, PLAN.md, README.md, không thấy file .env.local.
- Đổi [ ] thành [x] ở đầu Phase 11.

## Phase 12 - Bảo Mật + Dọn Dẹp Trước Launch - [x]

Mục tiêu: Web an toàn để lên mạng thật, không còn mật khẩu mặc định, không còn dữ liệu test.
1. Xóa sản phẩm test duck $99 và sản phẩm test a $99 trong /admin/products và trong Supabase.
2. Đổi ADMIN_PASSWORD từ admin123 thành mật khẩu mạnh mới trong .env.local và ghi chú phải đổi trên Vercel, không hardcode mật khẩu trong code.
3. Siết RLS: products chỉ cho public SELECT, custom_orders chỉ cho public INSERT và SELECT của chính mình nếu có, UPDATE/DELETE products và custom_orders chỉ Admin qua API route có kiểm tra cookie admin. Ghi rõ SQL mới vào supabase-setup.sql, chạy lại trên Supabase.
4. Tạo file .env.example liệt kê tất cả biến cần có, không ghi giá trị thật.
5. Kiểm tra không còn key thật, không còn console.log debug, không còn link Duck.glb test trong code chính.
Kiểm tra pass: npm run build pass, vào /admin không đăng nhập được bằng admin123 nữa, thử gọi API xóa sản phẩm không có cookie admin thì bị chặn, .env.local không có trên GitHub.
Đổi [ ] thành [x] ở đầu Phase 12.

## Phase 13 - Trải Nghiệm Mua Hàng Đầy Đủ - [x]

Mục tiêu: Khách tìm được món muốn mua, đặt xong biết đơn đi đâu.
1. Thêm Search + Filter + Sort ở trang chủ: ô tìm theo tên, lọc theo loại Dog/Cat/Other, lọc theo giá dưới $35 / $35-45 / trên $45, sắp xếp theo giá tăng/giảm và tên A-Z.
2. Tạo trang /checkout/success: sau khi checkout test thành công hiện mã đơn, tổng tiền, nút Back to Shop và nút Track Order.
3. Tạo trang /orders/[id] hoặc /track: nhập mã đơn hoặc email để xem trạng thái New / Printing / Shipped.
4. Lưu đơn hàng thật vào bảng orders trong Supabase khi checkout, không chỉ lưu trong localStorage.
5. Thêm Toast thông báo khi Add to Cart thành công, khi xóa khỏi giỏ, khi lưu sản phẩm trong Admin.
Kiểm tra pass: npm run build pass, tìm "corgi" ra đúng 1 sản phẩm, lọc giá dưới $35 ra đúng danh sách, đặt hàng test xong thấy trang success có mã đơn, vào /track thấy trạng thái đơn đó.
Đổi [ ] thành [x] ở đầu Phase 13.

## Phase 14 - Trang Nội Dung + Pháp Lý + Lỗi - [x]

Mục tiêu: Web nhìn như shop thật, có đủ trang để khách tin tưởng và Google không phạt.
1. Tạo các trang: /about, /contact (form liên hệ lưu vào Supabase), /faq, /shipping, /returns, /privacy, /terms.
2. Làm Footer đầy đủ: link tới tất cả trang trên, link Shop, Custom Order, email, social.
3. Tạo trang 404 riêng theo design Phase 7, có nút Back to Home.
4. Thêm Loading state và Error state cho trang chủ, trang chi tiết, giỏ hàng.
5. Thêm Breadcrumb ở trang chi tiết: Home / Shop / Tên sản phẩm.
Kiểm tra pass: npm run build pass, mở từng trang /about, /contact, /faq, /shipping, /returns, /privacy, /terms đều hiện đúng nội dung, mở 1 link sai thì thấy trang 404 đẹp, Footer hiện đủ link trên mobile và desktop.
Đổi [ ] thành [x] ở đầu Phase 14.

## Phase 15 - Email + Newsletter - [x]

Mục tiêu: Có đơn mới là Admin biết ngay, khách nhận được xác nhận.
1. Thêm form Newsletter ở Footer: nhập email, lưu vào bảng newsletter_subscribers trong Supabase, hiện thông báo đã đăng ký.
2. Khi khách gửi Custom Order thì gửi email thông báo cho Admin (dùng Resend hoặc Supabase Edge Function, ghi rõ key cần thêm vào .env.local là RESEND_API_KEY, nếu chưa có key thì chỉ lưu vào Supabase và hiện log).
3. Khi checkout thành công thì hiện thông báo sẽ gửi email xác nhận, lưu email khách vào bảng orders.
Kiểm tra pass: npm run build pass, đăng ký newsletter xong vào Supabase thấy email đó, gửi 1 đơn Custom xong vào /admin thấy đơn đó với status New.
Đổi [ ] thành [x] ở đầu Phase 15.

## Phase 16 - SEO + Hiệu Năng + Analytics - [x]

Mục tiêu: Google tìm được web, web load nhanh, biết khách vào từ đâu.
1. Thêm metadata cho từng trang: title, description, Open Graph, Twitter Card, canonical.
2. Tạo file public/robots.txt, public/sitemap.xml tự tạo từ danh sách sản phẩm, public/favicon.ico theo logo shop.
3. Dùng next/image cho tất cả ảnh sản phẩm, thêm loading lazy, thêm alt text.
4. Thêm Google Analytics hoặc Plausible (chỉ cần thêm biến NEXT_PUBLIC_GA_ID vào .env.local, nếu chưa có thì để placeholder).
5. Kiểm tra tốc độ bằng Lighthouse, sửa lỗi lớn nếu có.
Kiểm tra pass: npm run build pass, mở View Source thấy meta title/description đúng từng trang, mở /robots.txt và /sitemap.xml được, ảnh sản phẩm load bằng next/image.
Đổi [ ] thành [x] ở đầu Phase 16.

## Phase 17 - Test Tự Động Playwright - [x]

Mục tiêu: Sửa code không cần test tay lại từ đầu, chạy 1 lệnh là test hết.
1. Cài @playwright/test, tạo folder tests/e2e với 6 file: homepage.spec.ts, product.spec.ts, cart.spec.ts, checkout.spec.ts, custom.spec.ts, admin.spec.ts như đã mô tả trong Phase 12 cũ.
2. Thêm script "test:e2e": "playwright test" vào package.json.
3. Chạy npx playwright test, sửa lỗi cho tới khi tất cả test pass.
Kiểm tra pass: npm run build pass, npm run test:e2e báo tất cả test passed.
Đổi [ ] thành [x] ở đầu Phase 17.

## Phase 18 - Biến Thành Template Tái Dùng Cho Nhiều Web - [x]

Mục tiêu: Từ web này clone ra web khác trong 30 phút, chỉ đổi config, không sửa code logic.
1. Tạo file src/config/site.ts chứa toàn bộ thứ đổi theo từng shop: siteName, tagline, logo, colors, fonts, currency, contactEmail, socialLinks, heroTitle, heroDescription, features, categories.
2. Sửa Header, Hero, Footer, ProductCard, trang chủ, trang chi tiết để đọc từ site.ts thay vì hardcode chữ "3D Pet Shop", màu cam, và các câu mô tả.
3. Tạo file TEMPLATE-GUIDE.md ở root: hướng dẫn clone repo, đổi tên shop trong site.ts, đổi 10 sản phẩm mẫu trong Supabase, đổi ảnh trong Storage, đổi biến môi trường, deploy lên Vercel, checklist 10 bước.
4. Tạo file .env.example đầy đủ, cập nhật README.md với mục "How to reuse this template for a new shop".
Kiểm tra pass: npm run build pass, đổi siteName trong site.ts thành tên khác, refresh web thấy tên shop, Hero, Footer đổi theo mà không cần sửa file khác, đọc TEMPLATE-GUIDE.md làm theo được từ đầu tới cuối.
Đổi [ ] thành [x] ở đầu Phase 18, rồi mới làm Phase 6 Deploy thật.

## Học code sau mỗi phase

Sau khi Antigravity báo xong 1 phase, người dùng sẽ hỏi Local AI (Ollama Gemma/Qwen, không tốn token Pro) 1 câu:
"Giải thích file [tên file vừa làm] bằng tiếng Việt đơn giản, mỗi phần làm gì?"
Sau đó tự sửa 1 chỗ nhỏ bằng tay trong Antigravity IDE, ví dụ đổi giá, đổi chữ, đổi màu. Sửa được là đã hiểu.