import '@servicenow/sdk/global'

declare global {
    namespace Now {
        namespace Internal {
            interface Keys extends KeysRegistry {
                explicit: {
                    api: {
                        table: 'sys_ws_definition'
                        id: 'c76b4a5f435344e1961b6c4209c99f8d'
                    }
                    bom_json: {
                        table: 'sys_module'
                        id: 'e07c3e31525f47fe867aa35b86383aa7'
                    }
                    'deny-create': {
                        table: 'sys_security_acl'
                        id: 'c141f3a089874970b4cf563ada7f821b'
                    }
                    'deny-delete': {
                        table: 'sys_security_acl'
                        id: '5c3a3c9e02be4b7585530e922a263965'
                    }
                    'deny-write': {
                        table: 'sys_security_acl'
                        id: '0d838b2792724a61a8d73a3575f5d856'
                    }
                    invoke: {
                        table: 'sys_security_acl'
                        id: '99c793eaa6f54a2c81d024c34bc87373'
                    }
                    nav: {
                        table: 'sys_app_application'
                        id: 'fc9f9bc707a842409601bf774bd6cb53'
                    }
                    open: {
                        table: 'sys_app_module'
                        id: '3abd818a20684010a47778f74c6ef150'
                    }
                    operate: {
                        table: 'sys_ws_operation'
                        id: '74aea62053b4405cbcda3a34846ec95d'
                    }
                    own: {
                        table: 'sys_security_acl'
                        id: 'cfed1fa7dd894220ba4db3384381b6c3'
                    }
                    package_json: {
                        table: 'sys_module'
                        id: '8043c17aba194ac8a04bd452b5a9cc0b'
                    }
                    page: {
                        table: 'sys_security_acl'
                        id: 'fa30c279d3f04e1db7b9bab5a118781d'
                    }
                    src_server_operate_js: {
                        table: 'sys_module'
                        id: 'a91bee42ceb749818db57bee8a33f00f'
                    }
                }
                composite: [
                    {
                        table: 'sys_documentation'
                        id: '08d6410f0a7a4c7aaae4f9c8034ce422'
                        key: {
                            name: 'x_snc_wf_bridge_case'
                            element: 'evidence'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '0d31652951234702a4ddf98d558b8f2f'
                        key: {
                            sys_security_acl: 'cfed1fa7dd894220ba4db3384381b6c3'
                            sys_user_role: {
                                id: '4a1982d640584e4bb2ef757ca8204d3c'
                                key: {
                                    name: 'x_snc_wf_bridge.operator'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '132e46404d764de6bbcd5ae71bd3a226'
                        key: {
                            name: 'x_snc_wf_bridge_case'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '1a09f0c3c5a04777add04c035ec53716'
                        key: {
                            name: 'x_snc_wf_bridge_case'
                            element: 'subject'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact'
                        id: '297c4d3ae5394bd583990590584323be'
                        key: {
                            name: 'x_snc_wf_bridge_live.do - BYOUI Files'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: '3c4a9ab6ffc346dfae8d4052325f8d9a'
                        key: {
                            name: 'x_snc_wf_bridge_case'
                        }
                    },
                    {
                        table: 'sys_user_role'
                        id: '4a1982d640584e4bb2ef757ca8204d3c'
                        key: {
                            name: 'x_snc_wf_bridge.operator'
                        }
                    },
                    {
                        table: 'sys_ux_lib_asset'
                        id: '4a73067dadb54afab9e83d8500123bd4'
                        key: {
                            name: 'x_snc_wf_bridge/bundle.js.map'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: '5abb4f71a577453f928ea199e141f16f'
                        key: {
                            name: 'x_snc_wf_bridge_case'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '617d7a97336743c7b80b73be6d9f9764'
                        key: {
                            name: 'x_snc_wf_bridge_case'
                            element: 'rationale'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '6413d5f6e11845d6a6128622ec0d15de'
                        key: {
                            name: 'x_snc_wf_bridge_case'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: '799cdf3070eb4a52a96a0d5cfb62eb03'
                        key: {
                            application_file: 'b54fed5ba7154a4aaa9e370ee456bfa2'
                            source_artifact: '297c4d3ae5394bd583990590584323be'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: '957e5a3df2394563a07ff46aaddf5af3'
                        key: {
                            application_file: '4a73067dadb54afab9e83d8500123bd4'
                            source_artifact: '297c4d3ae5394bd583990590584323be'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'a226e45c7a714619a83325bea28e8a32'
                        key: {
                            name: 'x_snc_wf_bridge_case'
                            element: 'rationale'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'a86536b85a2d4f43bab00bcf459e4d72'
                        key: {
                            name: 'x_snc_wf_bridge_case'
                            element: 'disposition'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'accaedac9fb546e28d8f3625e945faa8'
                        key: {
                            name: 'x_snc_wf_bridge_case'
                            element: 'evidence'
                        }
                    },
                    {
                        table: 'sys_ui_page'
                        id: 'b54fed5ba7154a4aaa9e370ee456bfa2'
                        key: {
                            endpoint: 'x_snc_wf_bridge_live.do'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'c00af227d76b44b5b3f37caf9463c01e'
                        key: {
                            sys_security_acl: '99c793eaa6f54a2c81d024c34bc87373'
                            sys_user_role: {
                                id: '4a1982d640584e4bb2ef757ca8204d3c'
                                key: {
                                    name: 'x_snc_wf_bridge.operator'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ux_lib_asset'
                        id: 'cd7289c3c5354bc2af7751953bfbcb88'
                        key: {
                            name: 'x_snc_wf_bridge/bundle'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: 'cef81950afb345bfae752eeb3b9512f7'
                        key: {
                            application_file: 'cd7289c3c5354bc2af7751953bfbcb88'
                            source_artifact: '297c4d3ae5394bd583990590584323be'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'dbed98b970294f8ca207b911248a589b'
                        key: {
                            name: 'x_snc_wf_bridge_case'
                            element: 'subject'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'ef349edd8e3d4b669b008b5a30909a32'
                        key: {
                            name: 'x_snc_wf_bridge_case'
                            element: 'disposition'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'fc3a05eb890440be89b677b1c8aeb6b9'
                        key: {
                            sys_security_acl: 'fa30c279d3f04e1db7b9bab5a118781d'
                            sys_user_role: {
                                id: '4a1982d640584e4bb2ef757ca8204d3c'
                                key: {
                                    name: 'x_snc_wf_bridge.operator'
                                }
                            }
                        }
                    },
                ]
            }
        }
    }
}
