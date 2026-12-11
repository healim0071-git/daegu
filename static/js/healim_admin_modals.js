// Healim Daegu Admin UI Hydrator
// Injects admin buttons & write/publish modals ONLY when superadmin is logged in.
(function () {
  'use strict';

  function isSuperAdmin() {
    try {
      var u = JSON.parse(localStorage.getItem('healim_user') || 'null');
      return Boolean(u && (u.role === 'superadmin' || u.id === 'admin' || u.id === 'healim0071'));
    } catch (e) {
      return false;
    }
  }

  function hydrateAdminUI() {
    if (!isSuperAdmin()) return;

    // 1. FAQ page admin button & modal
    var faqSlot = document.getElementById('faqAdminWriteSlot');
    if (faqSlot && !document.getElementById('btnAdminWriteFaq')) {
      faqSlot.innerHTML =
        '<button type="button" id="btnAdminWriteFaq" onclick="openFaqModal()" style="display: inline-flex; padding: 9px 18px; background: #146369; color: #FFF; font-size: 13.5px; font-weight: 700; border: none; border-radius: 8px; cursor: pointer;">' +
        '\u270D\uFE0F \uC9C8\uBB38 \uC791\uC131' +
        '</button>';
    }

    var faqModal = document.getElementById('faqWriteModal');
    if (faqModal && !faqModal.querySelector('#faqWriteForm')) {
      faqModal.setAttribute('style', 'display: none; position: fixed; inset: 0; background: rgba(0,0,0,0.5); z-index: 100000; align-items: center; justify-content: center; padding: 16px;');
      faqModal.innerHTML =
        '<div style="background: #FFFFFF; border-radius: 16px; max-width: 640px; width: 100%; max-height: 90vh; overflow-y: auto; padding: 28px 24px; box-shadow: 0 20px 40px rgba(0,0,0,0.2);">' +
          '<div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px;">' +
            '<h3 id="writeFaqModalTitle" style="font-size: 18px; font-weight: 800; color: #0C4349; margin: 0;">\u270F\uFE0F FAQ \uC791\uC131 (\uCD5C\uACE0\uAD00\uB9AC\uC790)</h3>' +
            '<button type="button" onclick="closeFaqModal()" style="background: none; border: none; font-size: 24px; cursor: pointer; color: #94A3B8;">&times;</button>' +
          '</div>' +
          '<form id="faqWriteForm" onsubmit="handleSaveFaq(event)">' +
            '<input type="hidden" id="writeFaqId" value="" />' +
            '<div style="margin-bottom: 14px;">' +
              '<label style="display: block; font-size: 13px; font-weight: 700; color: #334155; margin-bottom: 6px;">\uC9C8\uD658 \uBD84\uB958</label>' +
              '<select id="writeFaqDisease" style="width: 100%; padding: 10px; border: 1px solid #CBD5E1; border-radius: 8px; font-size: 14px;">' +
                '<option value="\uD2F1\uC7A5\uC560">\uD2F1\uC7A5\uC560</option>' +
                '<option value="\uACF5\uD669\uC7A5\uC560">\uACF5\uD669\uC7A5\uC560</option>' +
                '<option value="\uBD88\uBA74\uC99D">\uBD88\uBA74\uC99D</option>' +
                '<option value="\uC790\uC728\uC2E0\uACBD\uC2E4\uC870\uC99D">\uC790\uC728\uC2E0\uACBD\uC2E4\uC870\uC99D</option>' +
                '<option value="\uC5B4\uC9C0\uB7FC\uC99D">\uC5B4\uC9C0\uB7FC\uC99D</option>' +
                '<option value="ADHD">ADHD</option>' +
                '<option value="\uAC15\uBC15\uC99D">\uAC15\uBC15\uC99D</option>' +
                '<option value="\uB300\uC778\uAE30\uD53C\uC99D">\uB300\uC778\uAE30\uD53C\uC99D</option>' +
                '<option value="\uBD88\uC548\uC7A5\uC560">\uBD88\uC548\uC7A5\uC560</option>' +
                '<option value="\uB2E4\uD55C\uC99D">\uB2E4\uD55C\uC99D</option>' +
                '<option value="\uAC31\uB144\uAE30">\uAC31\uB144\uAE30</option>' +
              '</select>' +
            '</div>' +
            '<div style="margin-bottom: 14px;">' +
              '<label style="display: block; font-size: 13px; font-weight: 700; color: #334155; margin-bottom: 6px;">\uC9C8\uBB38 (Q)</label>' +
              '<input type="text" id="writeFaqQuestion" required placeholder="\uC9C8\uBB38 \uB0B4\uC6A9\uC744 \uC785\uB825\uD558\uC138\uC694" style="width: 100%; padding: 10px; border: 1px solid #CBD5E1; border-radius: 8px; font-size: 14px;" />' +
            '</div>' +
            '<div style="margin-bottom: 20px;">' +
              '<label style="display: block; font-size: 13px; font-weight: 700; color: #334155; margin-bottom: 6px;">\uB2F5\uBCC0 \uB0B4\uC6A9 (A)</label>' +
              '<textarea id="writeFaqAnswer" required rows="9" placeholder="\uB2F5\uBCC0 \uB0B4\uC6A9\uC744 \uC0C1\uC138\uD788 \uC785\uB825\uD558\uC138\uC694" style="width: 100%; padding: 10px; border: 1px solid #CBD5E1; border-radius: 8px; font-size: 14px; line-height: 1.6;"></textarea>' +
            '</div>' +
            '<div style="display: flex; justify-content: flex-end; gap: 8px;">' +
              '<button type="button" onclick="closeFaqModal()" style="padding: 10px 18px; background: #F1F5F9; color: #475569; border: none; border-radius: 8px; font-size: 14px; font-weight: 700; cursor: pointer;">\uCDE8\uC18C</button>' +
              '<button type="submit" style="padding: 10px 22px; background: #146369; color: #FFFFFF; border: none; border-radius: 8px; font-size: 14px; font-weight: 700; cursor: pointer;">\uC800\uC7A5\uD558\uAE30</button>' +
            '</div>' +
          '</form>' +
        '</div>';
    }

    // 2. Columns page admin button & modals
    var colSlot = document.getElementById('colAdminWriteSlot');
    if (colSlot && !document.getElementById('btnAdminWriteColumn')) {
      colSlot.innerHTML =
        '<button type="button" id="btnAdminWriteColumn" onclick="openColumnWriteModal()" style="display: inline-flex; padding: 9px 18px; background: #008194; color: #FFF; font-size: 13.5px; font-weight: 700; border: none; border-radius: 8px; cursor: pointer;">' +
        '\u270D\uFE0F \uCE7C\uB7FC \uC791\uC131' +
        '</button>';
    }

    var customPub = document.getElementById('customTitlePublishModal');
    if (customPub && !customPub.querySelector('#customPublishTitle')) {
      customPub.setAttribute('style', 'display: none; position: fixed; inset: 0; background: rgba(12, 67, 73, 0.7); z-index: 100000; align-items: center; justify-content: center; backdrop-filter: blur(4px); padding: 16px;');
      customPub.innerHTML =
        '<div style="background: #FFFFFF; border-radius: 18px; width: 100%; max-width: 580px; box-shadow: 0 25px 50px rgba(0,0,0,0.25); border: 1px solid #CBD5E1; padding: 28px 24px;">' +
          '<div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 18px; border-bottom: 1.5px solid #F1F5F9; padding-bottom: 12px;">' +
            '<div style="display: flex; align-items: center; gap: 8px;">' +
              '<span style="font-size: 20px;">\u270D\uFE0F</span>' +
              '<h3 style="font-size: 17px; font-weight: 800; color: #0C4349; margin: 0;">\uCE58\uB8CC\uCE7C\uB7FC \uC81C\uBAA9\uC124\uC815 \uC989\uC2DC\uBC1C\uD589</h3>' +
            '</div>' +
            '<button type="button" onclick="closeCustomTitlePublishModal()" style="background: none; border: none; font-size: 24px; cursor: pointer; color: #94A3B8; line-height: 1;">&times;</button>' +
          '</div>' +
          '<div style="margin-bottom: 16px;">' +
            '<label style="display: block; font-size: 13px; font-weight: 700; color: #334155; margin-bottom: 6px;">\uBC1C\uD589 \uC9C8\uD658 \uC120\uD0DD</label>' +
            '<select id="customPublishDisease" style="width: 100%; padding: 10px 12px; border: 1.5px solid #CBD5E1; border-radius: 8px; font-size: 14px; outline: none; background: #FFF; color: #1E293B; font-weight: 600;">' +
              '<option value="\uD2F1\uC7A5\uC560">\uD2F1\uC7A5\uC560</option>' +
              '<option value="\uACF5\uD669\uC7A5\uC560">\uACF5\uD669\uC7A5\uC560</option>' +
              '<option value="\uBD88\uBA74\uC99D">\uBD88\uBA74\uC99D</option>' +
              '<option value="\uC790\uC728\uC2E0\uACBD\uC2E4\uC870\uC99D">\uC790\uC728\uC2E0\uACBD\uC2E4\uC870\uC99D</option>' +
              '<option value="\uC5B4\uC9C0\uB7FC\uC99D">\uC5B4\uC9C0\uB7FC\uC99D</option>' +
              '<option value="ADHD">ADHD</option>' +
              '<option value="\uAC15\uBC15\uC99D">\uAC15\uBC15\uC99D</option>' +
              '<option value="\uB300\uC778\uAE30\uD53C\uC99D">\uB300\uC778\uAE30\uD53C\uC99D</option>' +
              '<option value="\uBD88\uC548\uC7A5\uC560">\uBD88\uC548\uC7A5\uC560</option>' +
              '<option value="\uB2E4\uD55C\uC99D">\uB2E4\uD55C\uC99D</option>' +
              '<option value="\uAC31\uB144\uAE30">\uAC31\uB144\uAE30</option>' +
            '</select>' +
          '</div>' +
          '<div style="margin-bottom: 18px;">' +
            '<label style="display: block; font-size: 13px; font-weight: 700; color: #334155; margin-bottom: 6px;">\uBC1C\uD589\uD560 \uCE7C\uB7FC \uC81C\uBAA9 \uC785\uB825</label>' +
            '<input type="text" id="customPublishTitle" placeholder="\uC81C\uBAA9\uC744 \uC785\uB825\uD558\uC138\uC694" style="width: 100%; padding: 10px 12px; border: 1.5px solid #CBD5E1; border-radius: 8px; font-size: 14px; outline: none; box-sizing: border-box;" />' +
          '</div>' +
          '<div style="display: flex; justify-content: flex-end; gap: 8px;">' +
            '<button type="button" onclick="closeCustomTitlePublishModal()" style="padding: 10px 18px; background: #F1F5F9; color: #475569; font-size: 13.5px; font-weight: 700; border: none; border-radius: 8px; cursor: pointer;">\uCDE8\uC18C</button>' +
            '<button type="button" onclick="executeCustomTitlePublish()" style="padding: 10px 22px; background: #146369; color: #FFF; font-size: 13.5px; font-weight: 700; border: none; border-radius: 8px; cursor: pointer;">\uC989\uC2DC \uBC1C\uD589</button>' +
          '</div>' +
        '</div>';
    }

    var colModal = document.getElementById('columnWriteModal');
    if (colModal && !colModal.querySelector('#columnWriteForm')) {
      colModal.setAttribute('style', 'display: none; position: fixed; inset: 0; background: rgba(12, 67, 73, 0.7); z-index: 100000; align-items: center; justify-content: center; backdrop-filter: blur(4px); padding: 16px;');
      colModal.innerHTML =
        '<div style="background: #FFFFFF; border-radius: 18px; width: 100%; max-width: 680px; max-height: 90vh; overflow-y: auto; box-shadow: 0 25px 50px rgba(0,0,0,0.25); border: 1px solid #CBD5E1; padding: 28px 24px;">' +
          '<div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 18px; border-bottom: 1.5px solid #F1F5F9; padding-bottom: 12px;">' +
            '<h3 id="writeColModalTitle" style="font-size: 18px; font-weight: 800; color: #0C4349; margin: 0;">\u270D\uFE0F \uCE58\uB8CC\uCE7C\uB7FC \uC791\uC131 (\uCD5C\uACE0\uAD00\uB9AC\uC790)</h3>' +
            '<button type="button" onclick="closeColumnWriteModal()" style="background: none; border: none; font-size: 24px; cursor: pointer; color: #94A3B8; line-height: 1;">&times;</button>' +
          '</div>' +
          '<form id="columnWriteForm" onsubmit="handleSaveColumn(event)">' +
            '<input type="hidden" id="writeColId" value="" />' +
            '<div style="margin-bottom: 14px;">' +
              '<label style="display: block; font-size: 13px; font-weight: 700; color: #334155; margin-bottom: 6px;">\uC9C8\uD658 \uBD84\uB958</label>' +
              '<select id="writeColCategory" style="width: 100%; padding: 10px; border: 1px solid #CBD5E1; border-radius: 8px; font-size: 14px;">' +
                '<option value="\uD2F1\uC7A5\uC560">\uD2F1\uC7A5\uC560</option>' +
                '<option value="\uACF5\uD669\uC7A5\uC560">\uACF5\uD669\uC7A5\uC560</option>' +
                '<option value="\uBD88\uBA74\uC99D">\uBD88\uBA74\uC99D</option>' +
                '<option value="\uC790\uC728\uC2E0\uACBD\uC2E4\uC870\uC99D">\uC790\uC728\uC2E0\uACBD\uC2E4\uC870\uC99D</option>' +
                '<option value="\uC5B4\uC9C0\uB7FC\uC99D">\uC5B4\uC9C0\uB7FC\uC99D</option>' +
                '<option value="ADHD">ADHD</option>' +
                '<option value="\uAC15\uBC15\uC99D">\uAC15\uBC15\uC99D</option>' +
                '<option value="\uB300\uC778\uAE30\uD53C\uC99D">\uB300\uC778\uAE30\uD53C\uC99D</option>' +
                '<option value="\uBD88\uC548\uC7A5\uC560">\uBD88\uC548\uC7A5\uC560</option>' +
                '<option value="\uB2E4\uD55C\uC99D">\uB2E4\uD55C\uC99D</option>' +
                '<option value="\uAC31\uB144\uAE30">\uAC31\uB144\uAE30</option>' +
              '</select>' +
            '</div>' +
            '<div style="margin-bottom: 14px;">' +
              '<label style="display: block; font-size: 13px; font-weight: 700; color: #334155; margin-bottom: 6px;">\uCE7C\uB7FC \uC81C\uBAA9</label>' +
              '<input type="text" id="writeColTitle" required placeholder="\uCE7C\uB7FC \uC81C\uBAA9\uC744 \uC785\uB825\uD558\uC138\uC694" style="width: 100%; padding: 10px; border: 1px solid #CBD5E1; border-radius: 8px; font-size: 14px;" />' +
            '</div>' +
            '<div style="margin-bottom: 14px;">' +
              '<label style="display: block; font-size: 13px; font-weight: 700; color: #334155; margin-bottom: 6px;">\uC694\uC57D\uBB38 (Summary)</label>' +
              '<input type="text" id="writeColSummary" placeholder="\uCE7C\uB7FC \uC694\uC57D\uBB38" style="width: 100%; padding: 10px; border: 1px solid #CBD5E1; border-radius: 8px; font-size: 14px;" />' +
            '</div>' +
            '<div style="margin-bottom: 20px;">' +
              '<label style="display: block; font-size: 13px; font-weight: 700; color: #334155; margin-bottom: 6px;">\uCE7C\uB7FC \uBCF8\uBB38 \uB0B4\uC6A9</label>' +
              '<textarea id="writeColContent" required rows="10" placeholder="\uCE7C\uB7FC \uBCF8\uBB38 \uB0B4\uC6A9\uC744 \uC785\uB825\uD558\uC138\uC694" style="width: 100%; padding: 10px; border: 1px solid #CBD5E1; border-radius: 8px; font-size: 14px; line-height: 1.6;"></textarea>' +
            '</div>' +
            '<div style="display: flex; justify-content: flex-end; gap: 8px;">' +
              '<button type="button" onclick="closeColumnWriteModal()" style="padding: 10px 18px; background: #F1F5F9; color: #475569; border: none; border-radius: 8px; font-size: 14px; font-weight: 700; cursor: pointer;">\uCDE8\uC18C</button>' +
              '<button type="submit" style="padding: 10px 22px; background: #146369; color: #FFFFFF; border: none; border-radius: 8px; font-size: 14px; font-weight: 700; cursor: pointer;">\uC800\uC7A5\uD558\uAE30</button>' +
            '</div>' +
          '</form>' +
        '</div>';
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', hydrateAdminUI);
  } else {
    hydrateAdminUI();
  }
})();
