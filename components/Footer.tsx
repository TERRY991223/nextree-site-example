
import React from 'react';
import Logo from './Logo';

const Footer: React.FC = () => {
  return (
    <footer className="bg-brand-dark border-t border-white/5 py-20">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12">
            <div className="mb-8 md:mb-0">
                <div className="flex items-center text-white mb-3">
                    <Logo className="h-10 md:h-12 w-auto" />
                </div>
                <div className="text-gray-400 font-bold ml-1">(주)넥스트리</div>
            </div>
            <div className="flex flex-wrap gap-4 text-sm text-gray-500">
                <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
                <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
                <a href="#" className="hover:text-white transition-colors">Sitemap</a>
            </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10 text-sm text-gray-400 leading-relaxed mb-12">
            <div>
                <p><strong>대표자:</strong> 송태국</p>
                <p><strong>사업자 등록번호:</strong> 119-86-91148</p>
                <p><strong>주소:</strong> 경기 성남시 수정구 금토로80번길 27 (금토동) 텔레칩스 207호~210호</p>
            </div>
            <div>
                <p><strong>이메일:</strong> propose@nextree.io</p>
                <p><strong>전화번호:</strong> 02-6332-5250</p>
                <p><strong>팩스:</strong> 02-5332-5950</p>
            </div>
            <div className="lg:text-right">
                <p className="text-xs">Copyright © Nextree All Rights Reserved.</p>
            </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
